'use client'
import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import Link from 'next/link'

export default function AddSlots() {
  const [cars, setCars] = useState<any[]>([])
  const [carId, setCarId] = useState('')
  const [type, setType] = useState('Viewing')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [msg, setMsg] = useState('')

  useEffect(() => {
    async function load() {
      const { data } = await supabase.from('listings').select('*').order('created_at', { ascending: false })
      setCars(data || [])
      // Read ?car= from URL without useSearchParams (avoids the Next.js crash)
      let fromUrl = ''
      try {
        const params = new URLSearchParams(window.location.search)
        fromUrl = params.get('car') || ''
      } catch {}
      if (fromUrl) setCarId(fromUrl)
      else if (data && data.length > 0) setCarId(String(data[0].id))
    }
    load()
  }, [])

  const selectedCar = cars.find((c: any) => String(c.id) === String(carId))
  // Seller decides: if viewing_fee_required === false, Viewing is FREE
  const viewingFeeOn = selectedCar?.viewing_fee_required !== false
  const viewingLabel = viewingFeeOn ? 'Viewing — £30 fee, refundable if you don’t like the car' : 'Viewing — FREE (you made viewing free for this car)'

  async function addSlot(e: any) {
    e.preventDefault()
    if (!carId || !date || !time) { setMsg('Please pick car, date and time.'); return }
    const { error } = await supabase.from('slots').insert([{
      listing_id: carId,
      type: type,
      slot_date: date,
      slot_time: time,
      is_booked: false
    }])
    if (error) { setMsg('Could not add slot: ' + error.message); return }
    setMsg('Slot added! Buyer can now book it.')
    setDate(''); setTime('')
  }

  return (
    <main style={{ fontFamily: 'sans-serif', padding: 24, maxWidth: 1100, margin: '0 auto', background: '#f0fdf4', minHeight: '100vh' }}>
      <div style={{ maxWidth: 600, margin: '0 auto' }}>
        <p><Link href="/">← Back to cars</Link></p>
        <h1 style={{ color: '#166534' }}>Add Slots For Your Car</h1>
        <p>Pick what slots you want to offer. Buyers can only book these. No cold calls, no time-wasters.</p>

        {selectedCar && (
          <div style={{ border: '1px solid #bbf7d0', background: viewingFeeOn ? '#fffbeb' : '#dcfce7', padding: 12, borderRadius: 12, marginBottom: 16 }}>
            <b>{selectedCar.title}</b>
            <p style={{ margin: '6px 0 0' }}>{viewingFeeOn ? 'Viewing on this car: £30 refundable if buyer doesn’t like the car.' : 'Viewing on this car: FREE — you made viewing free.'} Call is always FREE.</p>
          </div>
        )}

        <form onSubmit={addSlot} style={{ background: 'white', border: '1px solid #bbf7d0', padding: 16, borderRadius: 12 }}>
          <label style={{ fontSize: 13, fontWeight: 'bold', color: '#166534', display: 'block', marginBottom: 4 }}>Which car?</label>
          <select value={carId} onChange={e => setCarId(e.target.value)} style={{ padding: 10, borderRadius: 8, border: '1px solid #86efac', width: '100%', marginBottom: 12 }}>
            {cars.map((c: any) => <option key={c.id} value={String(c.id)}>{c.title}</option>)}
          </select>

          <label style={{ fontSize: 13, fontWeight: 'bold', color: '#166534', display: 'block', marginBottom: 4 }}>Type</label>
          <select value={type} onChange={e => setType(e.target.value)} style={{ padding: 10, borderRadius: 8, border: '1px solid #86efac', width: '100%', marginBottom: 12 }}>
            <option value="Call">Call — FREE</option>
            <option value="Viewing">{viewingLabel}</option>
          </select>

          <label style={{ fontSize: 13, fontWeight: 'bold', color: '#166534', display: 'block', marginBottom: 4 }}>Date — e.g. Mon 23 Nov</label>
          <input value={date} onChange={e => setDate(e.target.value)} placeholder="Mon 23 Nov" style={{ padding: 10, borderRadius: 8, border: '1px solid #86efac', width: '100%', marginBottom: 12 }} />
          <label style={{ fontSize: 13, fontWeight: 'bold', color: '#166534', display: 'block', marginBottom: 4 }}>Time — e.g. 10:00</label>
          <input value={time} onChange={e => setTime(e.target.value)} placeholder="10:00" style={{ padding: 10, borderRadius: 8, border: '1px solid #86efac', width: '100%', marginBottom: 12 }} />

          {msg && <p style={{ fontWeight: 'bold' }}>{msg}</p>}
          <button type="submit" style={{ background: '#15803d', color: 'white', padding: '12px 18px', borderRadius: 8, border: 'none', fontWeight: 'bold', cursor: 'pointer', width: '100%' }}>Add This Slot</button>
        </form>
      </div>
    </main>
  )
}