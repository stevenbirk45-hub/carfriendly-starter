'use client'
import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import Link from 'next/link'

export default function SavedPage() {
  const [cars, setCars] = useState<any[]>([])
  const [savedIds, setSavedIds] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  async function load() {
    try {
      const saved = JSON.parse(localStorage.getItem('saved_car_ids') || '[]')
      setSavedIds(Array.isArray(saved) ? saved : [])
      if (saved && saved.length > 0) {
        const { data } = await supabase.from('listings').select('*').in('id', saved)
        // Keep the order you saved them in
        const byId: any = {}
        ;(data || []).forEach((c: any) => { byId[String(c.id)] = c })
        setCars(saved.map((id: string) => byId[String(id)]).filter(Boolean))
      } else {
        setCars([])
      }
    } catch {
      setCars([])
    }
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  function unsave(carId: string) {
    const next = savedIds.filter(id => id !== String(carId))
    setSavedIds(next)
    localStorage.setItem('saved_car_ids', JSON.stringify(next))
    setCars(cars.filter((c: any) => String(c.id) !== String(carId)))
  }

  if (loading) return <main style={{ padding: 24, fontFamily: 'sans-serif', background: '#f0fdf4', minHeight: '100vh' }}>Loading saved cars...</main>

  return (
    <main style={{ fontFamily: 'sans-serif', padding: 24, maxWidth: 1100, margin: '0 auto', background: '#f0fdf4', minHeight: '100vh' }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <p><Link href="/">← Back to cars</Link></p>
        <h1 style={{ color: '#15803d' }}>❤️ Saved Cars ({cars.length})</h1>
        <p>Tap ♡ Save on any car to add it here. Tap ❤️ Saved to remove it.</p>

        {cars.length === 0 && (
          <div style={{ background: 'white', border: '1px solid #bbf7d0', padding: 24, borderRadius: 12, textAlign: 'center' }}>
            <p style={{ fontSize: 40, margin: 0 }}>♡</p>
            <h3 style={{ color: '#166534' }}>No saved cars yet</h3>
            <p style={{ color: '#555' }}>Go to the homepage, find a car you like, and tap <b>♡ Save</b> on the right side of the ad.</p>
            <Link href="/" style={{ background: '#15803d', color: 'white', padding: '10px 18px', borderRadius: 8, textDecoration: 'none', fontWeight: 'bold', display: 'inline-block' }}>Browse Cars →</Link>
          </div>
        )}

        {cars.map((car: any) => (
          <div key={car.id} style={{ display: 'flex', gap: 16, border: '1px solid #bbf7d0', background: 'white', padding: 16, marginBottom: 12, borderRadius: 12, alignItems: 'center' }}>
            <Link href={`/car/${car.id}`} style={{ textDecoration: 'none', color: 'black', display: 'flex', gap: 16, flex: 1, alignItems: 'center' }}>
              {car.image_url ? <img src={car.image_url} alt={car.title} style={{ width: 140, height: 90, objectFit: 'cover', borderRadius: 8 }} /> : <div style={{ width: 140, height: 90, background: '#dcfce7', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30 }}>🚗</div>}
              <div>
                <h3 style={{ margin: 0 }}>{car.title}</h3>
                <p style={{ margin: '4px 0' }}>{car.year} • {car.mileage} miles • {car.postcode}</p>
                <p style={{ margin: 0, fontWeight: 'bold', fontSize: 20, color: '#15803d' }}>£{car.price} — Offer £{car.offer_min}+ →</p>
                {car.body_type || car.colour || car.fuel_type ? <p style={{ margin: '4px 0 0', fontSize: 13, color: '#555' }}>{[car.body_type, car.colour, car.gearbox, car.fuel_type].filter(Boolean).join(' • ')}</p> : null}
              </div>
            </Link>
            <button onClick={() => unsave(String(car.id))} style={{ background: '#15803d', color: 'white', border: '1px solid #86efac', padding: '10px 14px', borderRadius: 8, cursor: 'pointer', fontWeight: 'bold', whiteSpace: 'nowrap', flexShrink: 0 }}>❤️ Saved — Tap to Remove</button>
          </div>
        ))}

        <footer style={{ marginTop: 40, padding: '24px 16px', background: '#14532d', borderRadius: 12, color: 'white', textAlign: 'center' }}>
          <p style={{ margin: '0 0 12px', fontWeight: 'bold', fontSize: 18 }}>CarFriendly</p>
          <p style={{ margin: '0 0 12px', color: '#dcfce7' }}>Car Buying, The Friendly Way. No commission. £1/day max £60.</p>
          <p style={{ margin: 0, display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center' }}>
            <Link href="/how-it-works" style={{ color: 'white' }}>How It Works / Fees</Link>
            <Link href="/terms" style={{ color: 'white' }}>Terms & Contact</Link>
            <Link href="/about" style={{ color: 'white' }}>Why CarFriendly</Link>
            <Link href="/privacy" style={{ color: 'white' }}>Privacy</Link>
          </p>
          <p style={{ margin: '16px 0 0', fontSize: 13, color: '#bbf7d0' }}>Contact: abc@carfriendly.com • © 2026 CarFriendly</p>
        </footer>
      </div>
    </main>
  )
}