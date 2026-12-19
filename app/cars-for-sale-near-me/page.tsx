import { supabase } from '../../lib/supabase'
import Link from 'next/link'

export default async function Page() {
  const { data: listings } = await supabase.from('listings').select('*')
  return (
    <main style={{ fontFamily: 'sans-serif', padding: 24, maxWidth: 1100, margin: '0 auto', background: '#f0fdf4', minHeight: '100vh' }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <p><Link href="/">← Back to CarFriendly</Link></p>
        <h1 style={{ fontSize: 38, lineHeight: 1.1, color: '#15803d' }}>Cars For Sale Near Me — Real Cars, Real Sellers, Real Slots</h1>
        <p style={{ fontSize: 18, color: '#333' }}>Tired of adverts where the seller never replies? Every car below has a seller who has already picked when they’ll take Calls and Viewings. You don’t message and hope — you offer and book.</p>

        <div style={{ background: '#14532d', color: 'white', padding: '12px 16px', borderRadius: 12, marginBottom: 16, textAlign: 'center' }}>
          <b>🎄 Christmas & New Year Offer:</b> Sellers pay no £1/day until 15 January 2027.
        </div>

        <div style={{ background: '#dcfce7', border: '1px solid #86efac', padding: 16, borderRadius: 12 }}>
          <h3 style={{ marginTop: 0, color: '#166534' }}>Why “near me” is better here</h3>
          <p style={{ marginBottom: 0 }}>Filter by postcode / distance in the full site. For now, these are live cars near Preston. Each one shows its postcode, so you know how far it is before you offer.</p>
          <p style={{ margin: '8px 0 0' }}>Call FREE. Viewing £30 refundable if you don’t like the car — or FREE if seller made viewing free.</p>
        </div>
        <h2 style={{ marginTop: 28, color: '#166534' }}>Live Cars Near You: {listings?.length}</h2>
        {listings?.map((car: any) => (
          <Link key={car.id} href={`/car/${car.id}`} style={{ textDecoration: 'none', color: 'black' }}>
            <div style={{ display: 'flex', gap: 16, border: '1px solid #bbf7d0', background: 'white', padding: 16, marginBottom: 12, borderRadius: 12 }}>
              {car.image_url ? (
                <img src={car.image_url} alt={car.title} style={{ width: 120, height: 80, objectFit: 'cover', borderRadius: 8 }} />
              ) : (
                <div style={{ width: 120, height: 80, background: '#dcfce7', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30 }}>🚗</div>
              )}
              <div><h3 style={{ margin: 0 }}>{car.title}</h3><p style={{ margin: '4px 0' }}>{car.year} • {car.mileage} miles • {car.postcode}</p><p style={{ margin: 0, fontWeight: 'bold', fontSize: 20, color: '#15803d' }}>£{car.price} — Offer £{car.offer_min}+ →</p></div>
            </div>
          </Link>
        ))}
        <p><Link href="/buy-a-car-in-preston" style={{ color: '#15803d', fontWeight: 'bold' }}>Buy a car in Preston →</Link></p>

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