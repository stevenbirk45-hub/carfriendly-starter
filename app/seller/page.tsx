'use client'
import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import Link from 'next/link'

export default function SellerPage() {
  const [myCars, setMyCars] = useState<any[]>([])
  const [bookings, setBookings] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [msg, setMsg] = useState('')

  async function load() {
    const { data: { session } } = await supabase.auth.getSession()
    if (!session) { setLoading(false); return }
    const { data: all } = await supabase.from('listings').select('*').order('created_at', { ascending: false })
    const mine = (all || []).filter((c: any) => !c.user_id || c.user_id === session.user.id)
    setMyCars(mine)
    const ids = mine.map((c: any) => c.id)
    if (ids.length > 0) {
      const { data: mySlots } = await supabase.from('slots').select('id, listing_id, type, slot_date, slot_time').in('listing_id', ids)
      const slotIds = (mySlots || []).map((s: any) => s.id)
      if (slotIds.length > 0) {
        const { data: bk } = await supabase.from('bookings').select('*').in('slot_id', slotIds).order('created_at', { ascending: false })
        const slotMap: any = {}
        ;(mySlots || []).forEach((s: any) => { slotMap[s.id] = s })
        const enriched = (bk || []).map((b: any) => ({
          ...b,
          slot: slotMap[b.slot_id],
          car: mine.find((c: any) => c.id === slotMap[b.slot_id]?.listing_id)
        }))
        setBookings(enriched)
      } else {
        setBookings([])
      }
    }
    setLoading(false)
  }

  useEffect(() => {
    async function run() {
      const q = new URLSearchParams(window.location.search)
      if (q.get('card_cancelled') === '1') setMsg('Card not added. No money taken.')
      const sessionId = q.get('session_id')
      if (q.get('card') === '1' && sessionId) {
        const res = await fetch('/api/confirm-card', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ sessionId })
        })
        const data = await res.json()
        if (data.listingId && data.subscriptionId) {
          const { error } = await supabase.from('listings').update({
            stripe_customer_id: data.customerId,
            stripe_subscription_id: data.subscriptionId,
            card_added_at: new Date().toISOString(),
            billing_status: 'card_added'
          }).eq('id', data.listingId)
          if (error) setMsg('Card added in Stripe, but saving failed: ' + error.message)
          else setMsg('Card added ✅ £0 today. £1/day starts 15 January 2027, max £60 for a year.')
        } else setMsg('Stripe error: ' + (data.error || 'could not confirm card'))
        window.history.replaceState({}, '', '/seller')
      }
      load()
    }
    run()
  }, [])

  async function stopBilling(car: any) {
    if (!car.stripe_subscription_id) return true
    const res = await fetch('/api/stop-billing', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ subscriptionId: car.stripe_subscription_id })
    })
    const data = await res.json()
    if (!data.ok) { alert('Stripe error stopping billing: ' + (data.error || 'unknown') + '. Nothing changed, try again.'); return false }
    return true
  }

  async function setStatus(car: any, newStatus: string) {
    if (newStatus === 'sold' && !confirm('Mark this car as SOLD? This stops the £1/day billing.')) return
    if (newStatus === 'paused' && !confirm('Pause this advert? This cancels £1/day billing. Add card again when you resume.')) return
    if (newStatus === 'paused' || newStatus === 'sold') {
      const stopped = await stopBilling(car)
      if (!stopped) return
      const { error } = await supabase.from('listings').update({
        status: newStatus,
        stripe_customer_id: null,
        stripe_subscription_id: null,
        card_added_at: null,
        billing_status: null
      }).eq('id', car.id)
      if (error) { alert('Billing stopped in Stripe, but saving failed: ' + error.message); return }
      setMsg(newStatus === 'sold' ? 'Marked SOLD ✅ £1/day billing stopped.' : 'Paused ✅ £1/day billing stopped. Add card again when you resume.')
    } else {
      await supabase.from('listings').update({ status: newStatus }).eq('id', car.id)
      setMsg('Resumed ✅ Add card to restart £1/day from 15 January 2027.')
    }
    load()
  }

  async function deleteCar(car: any) {
    if (!confirm('Delete this listing? This stops £1/day billing and cannot be undone.')) return
    const stopped = await stopBilling(car)
    if (!stopped) return
    const { error } = await supabase.from('listings').delete().eq('id', car.id)
    if (error) { alert('Billing stopped in Stripe, but delete failed: ' + error.message); return }
    setMsg('Listing deleted ✅ £1/day billing stopped.')
    load()
  }

  async function addCard(car: any) {
    const res = await fetch('/api/add-card', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ listingId: car.id, carTitle: car.title })
    })
    const data = await res.json()
    if (data.url) window.location.href = data.url
    else alert('Stripe error: ' + (data.error || 'unknown'))
  }

  async function holdAction(b: any, action: string) {
    if (action === 'release' && !confirm('Release £30 hold? Buyer turned up and did not like the car, they pay £0.')) return
    if (action === 'take' && !confirm('Take £30? Only if buyer bought the car or did not turn up.')) return
    const res = await fetch('/api/hold-action', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ paymentIntentId: b.stripe_payment_intent_id, action })
    })
    const data = await res.json()
    if (!data.holdStatus) { alert('Stripe error: ' + (data.error || 'unknown')); return }
    const { error } = await supabase.from('bookings').update({ hold_status: data.holdStatus }).eq('id', b.id)
    if (error) { alert('Stripe done, but saving failed: ' + error.message); return }
    setMsg(action === 'release' ? '£30 hold released. Buyer pays £0.' : '£30 taken.')
    load()
  }

  if (loading) return <main style={{ padding: 24, fontFamily: 'sans-serif', background: '#f0fdf4', minHeight: '100vh' }}>Loading your seller dashboard...</main>

  const christmasFree = new Date() < new Date('2027-01-15T00:00:00')

  return (
    <main style={{ fontFamily: 'sans-serif', padding: 24, maxWidth: 1100, margin: '0 auto', background: '#f0fdf4', minHeight: '100vh' }}>
      <p><Link href="/">Back to cars</Link> | <Link href="/garage">My Garage</Link></p>
      <h1 style={{ color: '#15803d' }}>Seller Dashboard</h1>
      <p>Your cars, your bookings, your advert clock. List free, £1/day from 15 January 2027, max £60 for a year. 🎄 Christmas Offer: Pay no £1/day until 15 January 2027.</p>
      {msg && <div style={{ border: '1px solid #86efac', background: '#dcfce7', padding: 14, borderRadius: 12, marginBottom: 12 }}><b>{msg}</b></div>}

      <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
        <Link href="/add-car" style={{ background: '#15803d', color: 'white', padding: '12px 18px', borderRadius: 8, textDecoration: 'none', fontWeight: 'bold' }}>+ List Another Car Free</Link>
        <Link href="/saved" style={{ background: '#111', color: 'white', padding: '12px 18px', borderRadius: 8, textDecoration: 'none' }}>My Saved Cars</Link>
      </div>

      <h2 style={{ color: '#166534' }}>My Listings ({myCars.length})</h2>
      {myCars.length === 0 && <p>No listings yet. <Link href="/add-car">List your first car free</Link></p>}

      {myCars.map((car: any) => {
        const daysLive = car.created_at ? Math.max(0, Math.floor((new Date().getTime() - new Date(car.created_at).getTime()) / 86400000) + 1) : 1
        const owed = christmasFree ? 0 : Math.min(daysLive, 60) * 1
        const carBookings = bookings.filter((b: any) => b.slot?.listing_id === car.id)
        return (
          <div key={car.id} style={{ border: '1px solid #bbf7d0', background: 'white', padding: 16, borderRadius: 12, marginBottom: 12 }}>
            <h3 style={{ margin: '0 0 6px' }}>{car.title} - £{car.price}</h3>
            <p style={{ margin: '0 0 8px', color: '#555' }}>{car.year} - {car.mileage} miles - {car.postcode} - Offer from £{car.offer_min}</p>
            <p style={{ margin: '0 0 8px', background: '#dcfce7', border: '1px solid #86efac', padding: '8px 12px', borderRadius: 8 }}>
              Advert live: <b>{daysLive} day(s)</b> - Accrued: <b>£{owed}.00{christmasFree ? ' — 🎄 Christmas Offer, £0 until 15 Jan 2027' : ''}</b> - Max £60 for a year - Pause stops clock
            </p>
            <p style={{ margin: '0 0 8px' }}>Bookings on this car: <b>{carBookings.length}</b> — Viewing on this car: <b>{car.viewing_fee_required === false ? 'FREE — you made viewing free' : '£30 refundable if buyer doesn’t like the car'}</b></p>
            <p style={{ margin: 0, display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
              <span style={{ background: car.status === 'sold' ? '#dcfce7' : car.status === 'paused' ? '#fef3c7' : '#d1fae5', padding: '4px 10px', borderRadius: 20, fontSize: 13, fontWeight: 'bold' }}>
                {car.status === 'sold' ? 'SOLD - Clock stopped' : car.status === 'paused' ? 'PAUSED - Clock stopped' : 'LIVE'}
              </span>
              <Link href={`/car/${car.id}`} style={{ background: '#111', color: 'white', padding: '8px 14px', borderRadius: 8, textDecoration: 'none' }}>View Listing</Link>
              <Link href={`/add-slots?car=${car.id}`} style={{ background: '#15803d', color: 'white', padding: '8px 14px', borderRadius: 8, textDecoration: 'none' }}>+ Add Slots</Link>
              {car.billing_status === 'card_added'
                ? <span style={{ background: '#dcfce7', padding: '8px 14px', borderRadius: 8, fontWeight: 'bold', color: '#166534' }}>Card added ✅ £1/day from 15 Jan 2027</span>
                : car.status !== 'sold' && <button onClick={() => addCard(car)} style={{ background: '#16a34a', color: 'white', border: 'none', padding: '8px 14px', borderRadius: 8, cursor: 'pointer', fontWeight: 'bold' }}>Add card - £0 until 15 Jan 2027</button>}
              {car.status !== 'paused' && car.status !== 'sold' && <button onClick={() => setStatus(car, 'paused')} style={{ background: 'white', border: '1px solid #ccc', padding: '8px 14px', borderRadius: 8, cursor: 'pointer' }}>Pause Advert</button>}
              {car.status === 'paused' && <button onClick={() => setStatus(car, 'live')} style={{ background: '#15803d', color: 'white', border: 'none', padding: '8px 14px', borderRadius: 8, cursor: 'pointer' }}>Resume</button>}
              {car.status !== 'sold' && <button onClick={() => setStatus(car, 'sold')} style={{ background: '#111', color: 'white', border: 'none', padding: '8px 14px', borderRadius: 8, cursor: 'pointer' }}>Mark Sold</button>}
              <button onClick={() => deleteCar(car)} style={{ background: 'white', border: '1px solid #ccc', padding: '8px 14px', borderRadius: 8, cursor: 'pointer' }}>Delete</button>
            </p>
          </div>
        )
      })}

      <h2 style={{ marginTop: 32, color: '#166534' }}>All Bookings ({bookings.length})</h2>
      <p>Call Free - Viewing £30 refundable if buyer doesn’t like the car, or FREE if you made viewing free. Credited if they buy. Refunded if they turn up but don’t buy. Kept only on no-show.</p>
      {bookings.length === 0 && <p>No bookings yet. When a buyer makes a pre-qualified offer and books a slot, they will appear here.</p>}
      {bookings.map((b: any) => {
        const feeNum = Number(b.fee ?? 0)
        const isFree = feeNum === 0 || String(b.slot?.type || '').toLowerCase() === 'call'
        const holdStatus = b.hold_status || 'none'
        return (
          <div key={b.id} style={{ border: '1px solid #bbf7d0', background: 'white', padding: 14, borderRadius: 12, marginBottom: 10 }}>
            <b>{b.car?.title || 'Car'}</b> - {b.slot?.type || 'Slot'} - {b.slot?.slot_date || ''} {b.slot?.slot_time || ''} - Fee: <b>{isFree ? 'FREE' : '£' + feeNum + ' refundable'}</b>
            <p style={{ margin: '6px 0 0', color: '#555' }}>Buyer: {b.buyer_name || b.name || b.buyer_email || b.buyer_id || '-'} - Offer: £{b.offer_amount || b.offer || '-'} - Status: {b.status || 'Booked'}</p>
            {!isFree && holdStatus === 'held' && (
              <div style={{ marginTop: 10 }}>
                <p style={{ margin: '0 0 8px', color: '#15803d' }}><b>£30 hold placed ✅ Not taken yet.</b></p>
                <button onClick={() => holdAction(b, 'release')} style={{ background: '#16a34a', color: 'white', padding: '10px 16px', border: 0, borderRadius: 8, cursor: 'pointer', marginRight: 8 }}>Release hold - buyer pays £0</button>
                <button onClick={() => holdAction(b, 'take')} style={{ background: '#111', color: 'white', padding: '10px 16px', border: 0, borderRadius: 8, cursor: 'pointer' }}>Take £30 - bought / no-show</button>
              </div>
            )}
            {!isFree && holdStatus === 'released' && <p style={{ margin: '8px 0 0', color: '#15803d' }}><b>£30 hold released ✅ Buyer paid £0.</b></p>}
            {!isFree && holdStatus === 'taken' && <p style={{ margin: '8px 0 0' }}><b>£30 taken.</b></p>}
            {!isFree && holdStatus !== 'held' && holdStatus !== 'released' && holdStatus !== 'taken' && <p style={{ margin: '8px 0 0', color: '#b45309' }}><b>Waiting for buyer to place £30 hold.</b></p>}
          </div>
        )
      })}

      <footer style={{ marginTop: 40, padding: '24px 16px', background: '#14532d', borderRadius: 12, color: 'white', textAlign: 'center' }}>
        <p style={{ margin: '0 0 12px', fontWeight: 'bold', fontSize: 18 }}>CarFriendly</p>
        <p style={{ margin: '0 0 12px', color: '#dcfce7' }}>Car Buying, The Friendly Way. No commission. £1/day max £60 for a year.</p>
        <p style={{ margin: 0, display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link href="/how-it-works" style={{ color: 'white' }}>How It Works / Fees</Link>
          <Link href="/terms" style={{ color: 'white' }}>Terms & Contact</Link>
          <Link href="/about" style={{ color: 'white' }}>Why CarFriendly</Link>
          <Link href="/privacy" style={{ color: 'white' }}>Privacy</Link>
        </p>
        <p style={{ margin: '16px 0 0', fontSize: 13, color: '#bbf7d0' }}>Contact: carfriendlycare@gmail.com • © 2026 CarFriendly</p>
      </footer>
    </main>
  )
}