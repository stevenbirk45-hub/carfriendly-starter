'use client'
import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import Link from 'next/link'

export default function BookingsPage() {
  const [rows, setRows] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [msg, setMsg] = useState('')

  async function load() {
    const { data: bk } = await supabase.from('bookings').select('*').order('created_at', { ascending: false })
    const mine = bk || []
    if (mine.length === 0) { setRows([]); setLoading(false); return }
    const slotIds = mine.map((b: any) => b.slot_id)
    const { data: slots } = await supabase.from('slots').select('*').in('id', slotIds)
    const slotMap: any = {}
    ;(slots || []).forEach((s: any) => { slotMap[s.id] = s })
    const listingIds = (slots || []).map((s: any) => s.listing_id).filter(Boolean)
    const { data: listings } = await supabase.from('listings').select('*').in('id', listingIds)
    const carMap: any = {}
    ;(listings || []).forEach((c: any) => { carMap[c.id] = c })
    setRows(mine.map((b: any) => ({ booking: b, slot: slotMap[b.slot_id] || {}, car: carMap[slotMap[b.slot_id]?.listing_id] || null })))
    setLoading(false)
  }

  useEffect(() => {
    async function run() {
      const q = new URLSearchParams(window.location.search)
      if (q.get('cancelled') === '1') setMsg('Viewing hold cancelled. No money held.')
      const sessionId = q.get('session_id')
      if (q.get('hold') === '1' && sessionId) {
        const res = await fetch('/api/confirm-hold', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ sessionId })
        })
        const data = await res.json()
        if (data.bookingId && data.paymentIntentId) {
          const { error } = await supabase.from('bookings').update({
            stripe_payment_intent_id: data.paymentIntentId,
            stripe_session_id: data.sessionId,
            hold_status: 'held',
            hold_placed_at: new Date().toISOString()
          }).eq('id', data.bookingId)
          if (error) setMsg('Hold placed in Stripe, but saving failed: ' + error.message)
          else setMsg('£30 viewing hold placed and saved. It is only a hold, not taken. Released if you turn up and do not like the car.')
        } else {
          setMsg('Stripe error: ' + (data.error || 'could not confirm hold'))
        }
        window.history.replaceState({}, '', '/bookings')
      }
      load()
    }
    run()
  }, [])

  async function payHold(r: any) {
    const res = await fetch('/api/viewing-hold', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ bookingId: r.booking.id, carTitle: r.car ? r.car.title : 'Car' })
    })
    const data = await res.json()
    if (data.url) window.location.href = data.url
    else alert('Stripe error: ' + (data.error || 'unknown'))
  }

  if (loading) return <main style={{ padding: 24, fontFamily: 'sans-serif', background: '#f0fdf4', minHeight: '100vh' }}>Loading...</main>

  return (
    <main style={{ fontFamily: 'sans-serif', padding: 24, maxWidth: 800, margin: '0 auto', background: '#f0fdf4', minHeight: '100vh' }}>
      <p><Link href="/">Back to cars</Link> | <Link href="/saved">My Saved Cars</Link> | <Link href="/garage">My Garage</Link> | <Link href="/seller">Seller Dashboard</Link></p>
      <h1 style={{ color: '#15803d' }}>My Bookings</h1>
      <p>Your calls and viewings. Call FREE - Viewing £30 refundable if you don’t like the car, or FREE if seller made viewing free. Credited if you buy. Refunded if you turn up but don’t buy.</p>
      {msg && <div style={{ border: '1px solid #86efac', background: '#dcfce7', padding: 14, borderRadius: 12, marginBottom: 12 }}><b>{msg}</b></div>}
      {rows.length === 0 && <div style={{ border: '1px solid #bbf7d0', background: 'white', padding: 20, borderRadius: 12 }}><p>No bookings yet.</p><p>Go to <Link href="/">home</Link>, pick a car, type offer + your email, then Book This Slot.</p></div>}
      {rows.map((r: any) => {
        const feeNum = Number(r.booking.fee || 0)
        const isFree = feeNum === 0 || r.slot.type === 'Call' || r.car?.viewing_fee_required === false
        const holdStatus = r.booking.hold_status || 'none'
        return (
          <div key={r.booking.id} style={{ border: '1px solid #bbf7d0', background: 'white', padding: 16, borderRadius: 12, marginBottom: 12 }}>
            <h3 style={{ margin: '0 0 6px', color: '#166534' }}>{r.car ? r.car.title : 'Car'} - £{r.car ? r.car.price : '-'}</h3>
            <p style={{ margin: '0 0 6px', color: '#555' }}>{r.slot.type} - {r.slot.slot_date} at {r.slot.slot_time} - Offer: £{r.booking.offer_amount} - Fee: <b>{isFree ? 'FREE' : '£' + feeNum + ' refundable if you don’t like the car'}</b></p>
            <p style={{ margin: '0 0 10px' }}>Status: <b>{r.booking.status}</b> - Email: {r.booking.buyer_id}</p>
            {!isFree && holdStatus === 'held' && <p style={{ margin: 0, color: '#15803d' }}><b>£30 hold placed ✅ Not taken. Released if you turn up and do not like the car.</b></p>}
            {!isFree && holdStatus === 'released' && <p style={{ margin: 0, color: '#15803d' }}><b>£30 hold released ✅ You paid £0.</b></p>}
            {!isFree && holdStatus === 'taken' && <p style={{ margin: 0 }}><b>£30 viewing fee taken.</b></p>}
            {!isFree && holdStatus !== 'held' && holdStatus !== 'released' && holdStatus !== 'taken' && (
              <div>
                <p style={{ margin: '0 0 8px', fontSize: 14, color: '#374151' }}>£30 card hold only, not taken today. Released if you turn up and do not like the car. Viewing must be within 7 days.</p>
                <button onClick={() => payHold(r)} style={{ background: '#16a34a', color: 'white', padding: '12px 18px', border: 0, borderRadius: 10, fontSize: 16, cursor: 'pointer' }}>
                  Place £30 viewing hold
                </button>
              </div>
            )}
            {isFree && <p style={{ margin: 0, color: '#15803d' }}><b>No card needed - FREE</b></p>}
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