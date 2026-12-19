'use client'
import { useEffect, useState } from 'react'
import { supabase } from '../../../lib/supabase'
import Link from 'next/link'

export default function CarPage({ params }: any) {
  const [car, setCar] = useState<any>(null)
  const [slots, setSlots] = useState<any[]>([])
  const [offer, setOffer] = useState('')
  const [email, setEmail] = useState('')
  const [msg, setMsg] = useState('')
  const [id, setId] = useState('')
  const [isSaved, setIsSaved] = useState(false)

  useEffect(() => {
    async function load() {
      const p = await params
      setId(p.id)
      const { data: c } = await supabase.from('listings').select('*').eq('id', p.id).maybeSingle()
      setCar(c)
      const { data: s } = await supabase.from('slots').select('*').eq('listing_id', p.id).order('slot_date')
      setSlots(s || [])
      try {
        const saved = JSON.parse(localStorage.getItem('saved_car_ids') || '[]')
        setIsSaved(saved.includes(String(p.id)))
      } catch {}
    }
    load()
  }, [params])

  function toggleSave() {
    try {
      const saved = JSON.parse(localStorage.getItem('saved_car_ids') || '[]')
      let next: string[] = []
      if (saved.includes(String(id))) next = saved.filter((x: any) => String(x) !== String(id))
      else next = [...saved, String(id)]
      localStorage.setItem('saved_car_ids', JSON.stringify(next))
      setIsSaved(next.includes(String(id)))
    } catch {}
  }

  // Seller decides viewing fee: if viewing_fee_required === false, Viewing is FREE
  // Old cars with no value yet default to £30 (true)
  const viewingFeeOn = car?.viewing_fee_required !== false
  const getFeeForSlot = (slot: any) => {
    if (String(slot.type || '').toLowerCase() === 'call') return 0
    return viewingFeeOn ? 30 : 0
  }

  async function book(slot: any) {
    if (!email) { setMsg('Please type your email first.'); return }
    if (!offer) { setMsg('Please type your offer first.'); return }
    const fee = getFeeForSlot(slot)
    const { error: bErr } = await supabase.from('bookings').insert([{
      slot_id: slot.id,
      buyer_id: email,
      buyer_email: email,
      offer_amount: Number(offer),
      fee: fee,
      status: 'booked'
    }])
    if (bErr) { setMsg('Booking failed: ' + bErr.message); return }
    await supabase.from('slots').update({ is_booked: true }).eq('id', slot.id)
    setMsg(fee === 0 ? 'Booked! This slot is FREE - check My Bookings.' : 'Booked! Fee £30 refundable if you don’t like the car - check My Bookings.')
    const { data: s } = await supabase.from('slots').select('*').eq('listing_id', id).order('slot_date')
    setSlots(s || [])
  }

  if (!car) return <main style={{ padding: 24, fontFamily: 'sans-serif', background: '#f0fdf4', minHeight: '100vh' }}>Loading car...</main>
  const unlocked = offer !== '' && Number(offer) >= Number(car.offer_min)
  const isEV = String(car.fuel_type || '') === 'EV'
  const isEngine = car.fuel_type && !isEV
  const row = (label: string, value: any) => {
    if (!value) return null
    return <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, padding: '8px 0', borderBottom: '1px solid #f0fdf4' }}><span style={{ color: '#555' }}>{label}</span><b style={{ textAlign: 'right' }}>{value}</b></div>
  }

  return (
    <main style={{ fontFamily: 'sans-serif', padding: 24, maxWidth: 1100, margin: '0 auto', background: '#f0fdf4', minHeight: '100vh' }}>
      <div style={{ maxWidth: 700, margin: '0 auto' }}>
        <p><Link href="/">Back to cars</Link> | <Link href="/bookings">My Bookings</Link> | <Link href="/saved">Saved Cars</Link></p>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'flex-start', flexWrap: 'wrap' }}>
          <h1 style={{ color: '#15803d', margin: 0, flex: 1 }}>{car.title}</h1>
          <button onClick={toggleSave} style={{ background: isSaved ? '#15803d' : 'white', color: isSaved ? 'white' : '#111', border: '1px solid #86efac', padding: '10px 14px', borderRadius: 8, cursor: 'pointer', fontWeight: 'bold', whiteSpace: 'nowrap' }}>{isSaved ? '❤ Saved' : '♡ Save'}</button>
        </div>
        {car.image_url && <img src={car.image_url} alt={car.title} style={{ width: '100%', maxWidth: 600, height: 340, objectFit: 'cover', borderRadius: 12, marginBottom: 16, marginTop: 16, border: '1px solid #bbf7d0' }} />}
        {!car.image_url && <div style={{ width: '100%', maxWidth: 600, height: 200, background: '#dcfce7', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 60, marginBottom: 16, marginTop: 16 }}>🚗</div>}
        <p>{car.year} - {car.mileage} miles - {car.postcode}</p>
        <p style={{ fontSize: 28, fontWeight: 'bold', color: '#15803d' }}>£{car.price}</p>

        {/* VIEWING FEE - seller decides */}
        <div style={{ border: '1px solid #bbf7d0', background: viewingFeeOn ? '#fffbeb' : '#dcfce7', padding: 12, borderRadius: 12, marginBottom: 16 }}>
          {viewingFeeOn ? (
            <p style={{ margin: 0 }}><b>Viewing: £30</b> — refundable if you don’t like the car. Call is always FREE. Seller chose to charge for viewings on this car.</p>
          ) : (
            <p style={{ margin: 0 }}><b>Viewing: FREE</b> — seller made viewing free on this car. Call is always FREE too.</p>
          )}
        </div>

        {/* FULL DETAILS - from new Add Car form */}
        <div style={{ border: '1px solid #bbf7d0', background: 'white', padding: 16, borderRadius: 12, marginBottom: 16 }}>
          <h3 style={{ marginTop: 0, color: '#166534' }}>Car Details</h3>
          {row('Number Plate', car.reg)}
          {row('Condition', car.condition)}
          {row('Make', car.make || String(car.title || '').split(' ')[0])}
          {row('Model', car.model || String(car.title || '').split(' ').slice(1).join(' '))}
          {row('Trim', car.trim)}
          {row('Year', car.year)}
          {row('Mileage', car.mileage ? Number(car.mileage).toLocaleString() + ' miles' : null)}
          {row('Postcode', car.postcode)}
          {row('Seller Type', car.seller_type)}
          {row('Asking Price', car.price ? '£' + Number(car.price).toLocaleString() : null)}
          {row('Lowest Offer Seller Will Consider', car.offer_min ? '£' + Number(car.offer_min).toLocaleString() : null)}
          {row('Body Type', car.body_type)}
          {row('Colour', car.colour)}
          {row('Doors', car.doors ? car.doors + ' doors' : null)}
          {row('Seats', car.seats ? car.seats + ' seats' : null)}
          {row('Gearbox', car.gearbox)}
          {row('Fuel Type', car.fuel_type)}
          {isEngine && row('Engine Size', car.engine_size)}
          {isEngine && row('Engine Cylinders', car.engine_cylinders ? car.engine_cylinders + ' cylinder' : null)}
          {isEV && row('Battery Range', car.battery_range)}
          {isEngine && row('Fuel Consumption', car.fuel_consumption)}
          {row('Tax Per Year', car.tax_per_year)}
          {row('Insurance Group', car.insurance_group)}
          {row('Drivetrain', car.drivetrain)}
          {row('Viewing Fee', viewingFeeOn ? '£30 refundable if you don’t like the car' : 'FREE - Seller made viewing free')}
          {(car.details || car.description) && <div style={{ marginTop: 12, background: '#f0fdf4', padding: 12, borderRadius: 8 }}><b>Details</b><p style={{ margin: '6px 0 0', whiteSpace: 'pre-wrap' }}>{car.details || car.description}</p></div>}
          {!car.reg && !car.body_type && !car.colour && !car.details && <p style={{ color: '#777', marginBottom: 0 }}>This is an older listing — seller hasn’t added full details yet. Ask them on your Call / Viewing.</p>}
        </div>

        <div style={{ border: '1px solid #bbf7d0', background: 'white', padding: 16, borderRadius: 12, marginBottom: 16 }}>
          <h3 style={{ marginTop: 0, color: '#166534' }}>Make a Pre-Qualifying Offer</h3>
          <p>Seller will only unlock slots if your offer is <b>£{car.offer_min}</b> or more.</p>
          <input value={offer} onChange={e => setOffer(e.target.value)} type="number" placeholder={'e.g. ' + car.offer_min} style={{ padding: 10, borderRadius: 8, border: '1px solid #86efac', marginRight: 8 }} />
          <span>{unlocked ? 'Offer accepted - slots unlocked below' : 'Type an offer to unlock slots'}</span>
        </div>
        <div style={{ border: '2px solid #15803d', background: '#dcfce7', padding: 16, borderRadius: 12 }}>
          <h3 style={{ marginTop: 0, color: '#166534' }}>Book a Slot</h3>
          <div style={{ marginTop: 20, padding: 16, border: '1px solid #bbf7d0', background: 'white', borderRadius: 12 }}>
            <h3 style={{ marginTop: 0, color: '#166534' }}>Ready to buy?</h3>
            <p>Buy with partner bank escrow. No commission. Seller pays only £1/day listing fee, max £60 for a year.</p>
            <Link href={`/car/${car.id}/buy`} style={{ background: '#15803d', color: 'white', padding: '12px 18px', borderRadius: 8, textDecoration: 'none', display: 'inline-block', fontWeight: 'bold' }}>Buy This Car with Escrow →</Link>
          </div>
          <p style={{ marginTop: 16 }}>Your email (this is how we find your booking):</p>
          <input value={email} onChange={e => setEmail(e.target.value)} type="email" placeholder="carfriendlycare@gmail.com" style={{ padding: 10, borderRadius: 8, border: '1px solid #86efac', width: '100%', marginBottom: 12 }} />
          {msg && <p style={{ fontWeight: 'bold' }}>{msg}</p>}
          {slots.length === 0 && <p>All slots for this car are booked / none added yet.</p>}
          {slots.map((s: any) => {
            const fee = getFeeForSlot(s)
            const isCall = String(s.type || '').toLowerCase() === 'call'
            return (
              <div key={s.id} style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap', marginBottom: 10, borderBottom: '1px solid #bbf7d0', background: 'white', borderRadius: 8, padding: 10 }}>
                <span><b>{s.type}</b> - {s.slot_date} at {s.slot_time} - Fee {isCall ? '£0' : (fee === 0 ? '£0 - Seller made viewing free' : '£30 refundable if you don’t like the car')} - {s.is_booked ? 'Booked' : 'Available'}</span>
                <button onClick={() => book(s)} disabled={s.is_booked || !unlocked} style={{ background: s.is_booked ? '#ccc' : '#15803d', color: 'white', padding: '8px 14px', borderRadius: 8, border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>
                  {s.is_booked ? 'Booked' : unlocked ? 'Book This Slot' : 'Make Offer First'}
                </button>
              </div>
            )
          })}
          {!unlocked && <p style={{ color: '#555' }}>Tip: type offer {car.offer_min} or more above to unlock the Book buttons.</p>}
        </div>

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
      </div>
    </main>
  )
}