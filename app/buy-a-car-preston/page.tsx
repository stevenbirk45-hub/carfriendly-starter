import { supabase } from '../../lib/supabase'
import Link from 'next/link'

export default async function Page() {
  const { data: listings } = await supabase.from('listings').select('*')
  return (
    <main style={{ fontFamily: 'sans-serif', padding: 24, maxWidth: 1100, margin: '0 auto', background: '#f0fdf4', minHeight: '100vh' }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <p><Link href="/">← Back to CarFriendly</Link></p>
        <h1 style={{ fontSize: 38, lineHeight: 1.1, color: '#15803d' }}>Buy a Car in Preston — No Tyrekickers. Only Real Sellers.</h1>
        <p style={{ fontSize: 18, color: '#333' }}>Buying in Preston & North West? On CarFriendly every seller has set an Offer Gate and pre-listed Call & Viewing slots. You make a real offer, you book a real slot. No ghosting, no “is this still available?”</p>

        <div style={{ background: '#14532d', color: 'white', padding: '12px 16px', borderRadius: 12, marginBottom: 16, textAlign: 'center' }}>
          <b>🎄 Christmas & New Year Offer:</b> Sellers pay no £1/day until 15 January 2027.
        </div>

        <div style={{ background: '#dcfce7', border: '1px solid #86efac', padding: 16, borderRadius: 12 }}>
          <h3 style={{ marginTop: 0, color: '#166534' }}>How buying works</h3>
          <ol style={{ fontSize: 16, lineHeight: 1.7, marginBottom: 0 }}>
            <li><b>Find a car below</b> — live cars in Preston & nearby.</li>
            <li><b>Make a pre-qualifying offer</b> — e.g. Focus is £8,950, you need £8,200+ to unlock it.</li>
            <li><b>Book a slot</b> — Call FREE, Viewing £30 refundable if you don’t like the car (or FREE if seller made viewing free). Fee is credited off the price if you buy, refunded if you turn up and don’t buy.</li>
            <li><b>Buy via Partner Bank Escrow</b> — you pay the bank, not the seller. Bank holds it for 24hr cooling-off after delivery, then auto-releases.</li>
          </ol>
        </div>
        <h2 style={{ marginTop: 28, color: '#166534' }}>Live Cars in Preston & North West: {listings?.length}</h2>
        {listings?.map((car: any) => (
          <Link key={car.id} href={`/car/${car.id}`} style={{ textDecoration: 'none', color: 'black' }}>
            <div style={{ display: 'flex', gap: 16, border: '1px solid #bbf7d0', background: 'white', padding: 16, marginBottom: 12, borderRadius: 12 }}>
              {car.image_url ? (
                <img src={car.image_url} alt={car.title} style={{ width: 120, height: 80, objectFit: 'cover', borderRadius: 8 }} />
              ) : (
                <div style={{ width: 120, height: 80, background: '#dcfce7', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30 }}>🚗</div>
              )}
              <div><h3 style={{ margin: 0 }}>{car.title}</h3><p style={{ margin: '4px 0' }}>{car.year} • {car.mileage} miles • {car.postcode}</p><p style={{ margin: 0, fontWeight: 'bold', fontSize: 20, color: '#15803d' }}>£{car.price} — Offer £{car.offer_min}+ to unlock →</p></div>
            </div>
          </Link>
        ))}
        <p><Link href="/cars-for-sale-near-me" style={{ color: '#15803d', fontWeight: 'bold' }}>Cars for sale near me →</Link></p>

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