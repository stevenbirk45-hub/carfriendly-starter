'use client'
import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import Link from 'next/link'

export default function SellerPage() {
  const [myCars, setMyCars] = useState<any[]>([])
  const [bookings, setBookings] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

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

  useEffect(() => { load() }, [])

  async function setStatus(id: string, newStatus: string) {
    if (newStatus === 'sold' && !confirm('Mark this car as SOLD? This stops the 1/day clock.')) return
    if (newStatus === 'paused' && !confirm('Pause this advert? The 1/day clock stops while paused.')) return
    await supabase.from('listings').update({ status: newStatus }).eq('id', id)
    load()
  }

  async function deleteCar(id: string) {
    if (!confirm('Delete this listing? This cannot be undone.')) return
    await supabase.from('listings').delete().eq('id', id)
    load()
  }

  if (loading) return <main style={{ padding: 24, fontFamily: 'sans-serif', background: '#f0fdf4', minHeight: '100vh' }}>Loading your seller dashboard...</main>

  // Christmas Offer: no £1/day until 15 Jan 2027
  const christmasFree = new Date() < new Date('2027-01-15T00:00:00')

  return (
    <main style={{ fontFamily: 'sans-serif', padding: 24, maxWidth: 1100, margin: '0 auto', background: '#f0fdf4', minHeight: '100vh' }}>
      <p><Link href="/">Back to cars</Link> | <Link href="/garage">My Garage</Link></p>
      <h1 style={{ color: '#15803d' }}>Seller Dashboard</h1>
      <p>Your cars, your bookings, your advert clock. List free, £1/day accrues, billed at the end, max £60 for a year. 🎄 Christmas Offer: Pay no £1/day until 15 January 2027.</p>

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
              Advert live: <b>{daysLive} day(s)</b> - Accrued: <b>£{owed}.00{christmasFree ? ' — 🎄 Christmas Offer, £0 until 15 Jan 2027' : ''}</b> - Max £60 for a year - Billed at end - Pause stops clock
            </p>
            <p style={{ margin: '0 0 8px' }}>Bookings on this car: <b>{carBookings.length}</b> — Viewing on this car: <b>{car.viewing_fee_required === false ? 'FREE — you made viewing free' : '£30 refundable if buyer doesn’t like the car'}</b></p>
            <p style={{ margin: 0, display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
              <span style={{ background: car.status === 'sold' ? '#dcfce7' : car.status === 'paused' ? '#fef3c7' : '#d1fae5', padding: '4px 10px', borderRadius: 20, fontSize: 13, fontWeight: 'bold' }}>
                {car.status === 'sold' ? 'SOLD - Clock stopped' : car.status === 'paused' ? 'PAUSED - Clock stopped' : 'LIVE'}
              </span>
              <Link href={`/car/${car.id}`} style={{ background: '#111', color: 'white', padding: '8px 14px', borderRadius: 8, textDecoration: 'none' }}>View Listing</Link>
              <Link href={`/add-slots?car=${car.id}`} style={{ background: '#15803d', color: 'white', padding: '8px 14px', borderRadius: 8, textDecoration: 'none' }}>+ Add Slots</Link>
              {car.status !== 'paused' && car.status !== 'sold' && <button onClick={() => setStatus(car.id, 'paused')} style={{ background: 'white', border: '1px solid #ccc', padding: '8px 14px', borderRadius: 8, cursor: 'pointer' }}>Pause Advert</button>}
              {car.status === 'paused' && <button onClick={() => setStatus(car.id, 'live')} style={{ background: '#15803d', color: 'white', border: 'none', padding: '8px 14px', borderRadius: 8, cursor: 'pointer' }}>Resume</button>}
              {car.status !== 'sold' && <button onClick={() => setStatus(car.id, 'sold')} style={{ background: '#111', color: 'white', border: 'none', padding: '8px 14px', borderRadius: 8, cursor: 'pointer' }}>Mark Sold</button>}
              <button onClick={() => deleteCar(car.id)} style={{ background: 'white', border: '1px solid #ccc', padding: '8px 14px', borderRadius: 8, cursor: 'pointer' }}>Delete</button>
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
        return (
          <div key={b.id} style={{ border: '1px solid #bbf7d0', background: 'white', padding: 14, borderRadius: 12, marginBottom: 10 }}>
            <b>{b.car?.title || 'Car'}</b> - {b.slot?.type || 'Slot'} - {b.slot?.slot_date || ''} {b.slot?.slot_time || ''} - Fee: <b>{isFree ? 'FREE' : '£' + feeNum + ' refundable'}</b>
            <p style={{ margin: '6px 0 0', color: '#555' }}>Buyer: {b.buyer_name || b.name || b.buyer_email || '-'} - Offer: £{b.offer_amount || b.offer || '-'} - Status: {b.status || 'Booked'}</p>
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