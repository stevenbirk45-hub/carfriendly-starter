import { supabase } from '../../lib/supabase'
import Link from 'next/link'

export default async function Page() {
  const { data: listings } = await supabase.from('listings').select('*')
  return (
    <main style={{ fontFamily: 'sans-serif', padding: 24, maxWidth: 1100, margin: '0 auto', background: '#f0fdf4', minHeight: '100vh' }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <p><Link href="/">← Back to CarFriendly</Link></p>
        <h1 style={{ fontSize: 38, lineHeight: 1.1, color: '#15803d' }}>Cheap Finance Car — Find a Car, Then Get The Lowest Finance Deal</h1>
        <p style={{ fontSize: 18, color: '#333' }}>Looking for a car on finance? Start with a car you actually want, then we show you the lowest 3 finance deals ranked by total repayable — no sponsored placement. Updated every day at 06:00.</p>

        <div style={{ background: '#14532d', color: 'white', padding: '12px 16px', borderRadius: 12, marginBottom: 16, textAlign: 'center' }}>
          <b>🎄 Christmas & New Year Offer:</b> Sellers pay no £1/day until 15 January 2027.
        </div>

        <div style={{ background: '#dcfce7', border: '1px solid #86efac', padding: 16, borderRadius: 12 }}>
          <h3 style={{ marginTop: 0, color: '#166534' }}>How finance works on CarFriendly</h3>
          <p>1. Pick a car below. 2. Make a qualifying offer to unlock slots. 3. Book a viewing. 4. If you buy, choose finance at the escrow step — partner bank holds the money, you pay the finance partner monthly. We never arrange finance ourselves, we just show you the cheapest 3.</p>
          <p style={{ fontSize: 13, color: '#555', marginBottom: 0 }}>Example: Focus £8,950 — if you put £1,000 deposit and finance £7,950 over 36 months, the total repayable is what matters, not just the monthly payment. Always check the total.</p>
          <p style={{ margin: '8px 0 0' }}>Call FREE. Viewing £30 refundable if you don’t like the car — or FREE if seller made viewing free.</p>
        </div>
        <h2 style={{ marginTop: 28, color: '#166534' }}>Cars You Can Finance: {listings?.length}</h2>
        {listings?.map((car: any) => (
          <Link key={car.id} href={`/car/${car.id}`} style={{ textDecoration: 'none', color: 'black' }}>
            <div style={{ display: 'flex', gap: 16, border: '1px solid #bbf7d0', background: 'white', padding: 16, marginBottom: 12, borderRadius: 12 }}>
              {car.image_url ? (
                <img src={car.image_url} alt={car.title} style={{ width: 120, height: 80, objectFit: 'cover', borderRadius: 8 }} />
              ) : (
                <div style={{ width: 120, height: 80, background: '#dcfce7', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30 }}>🚗</div>
              )}
              <div><h3 style={{ margin: 0 }}>{car.title}</h3><p style={{ margin: '4px 0' }}>{car.year} • {car.mileage} miles • {car.postcode}</p><p style={{ margin: 0, fontWeight: 'bold', fontSize: 20, color: '#15803d' }}>£{car.price} — See finance options →</p></div>
            </div>
          </Link>
        ))}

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