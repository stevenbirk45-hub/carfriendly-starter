import Link from 'next/link'

export default function Page() {
  return (
    <main style={{ fontFamily: 'sans-serif', padding: 24, maxWidth: 1100, margin: '0 auto', background: '#f0fdf4', minHeight: '100vh' }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <p><Link href="/">← Back to CarFriendly</Link></p>
        <h1 style={{ fontSize: 38, lineHeight: 1.1, color: '#15803d' }}>Advertise Car For Sale — Reach Real Buyers, Not Time-Wasters</h1>
        <p style={{ fontSize: 18, color: '#333' }}>Your advert only goes to buyers who’ve made a qualifying offer. No public phone number. No open DMs. Your slots, your rules.</p>

        <div style={{ background: '#14532d', color: 'white', padding: '12px 16px', borderRadius: 12, marginBottom: 16, textAlign: 'center' }}>
          <b>🎄 Christmas & New Year Offer:</b> Pay no £1/day until 15 January 2027. List your car free until then.
        </div>

        <Link href="/add-car" style={{ display: 'inline-block', background: '#15803d', color: 'white', padding: '14px 24px', borderRadius: 8, textDecoration: 'none', fontWeight: 'bold', fontSize: 18 }}>Advertise My Car →</Link>

        <h2 style={{ marginTop: 32, color: '#166534' }}>What your advert includes</h2>
        <ul style={{ fontSize: 17, lineHeight: 1.7 }}>
          <li>Photo + details — buyers trust honest adverts</li>
          <li>Full filters: postcode / distance, price, mileage, year, fuel, transmission, body, colour, ULEZ, MOT, owners</li>
          <li>Offer Gate — you set auto-reject / review / auto-accept prices</li>
          <li>Call & Viewing slots you control — no one can book outside your slots</li>
          <li>Saved-search alerts — buyers looking for your exact car get pinged instantly</li>
        </ul>

        <div style={{ background: '#dcfce7', border: '1px solid #86efac', padding: 16, borderRadius: 12 }}>
          <h3 style={{ marginTop: 0, color: '#166534' }}>The CarFriendly difference</h3>
          <p style={{ marginBottom: 0 }}><b>Other car sites</b> = pay to list, then you get 100 messages from tyre-kickers. <b>CarFriendly</b> = £1/day, max £60 for a year, buyers must prove they’re serious with an offer subject to viewing before they can contact you.</p>
        </div>

        <div style={{ background: 'white', border: '1px solid #bbf7d0', padding: 16, borderRadius: 12, marginTop: 16 }}>
          <h3 style={{ marginTop: 0, color: '#166534' }}>Fees — No Hidden Fees</h3>
          <p style={{ margin: '6px 0' }}>• Listing: <b>£1/day, max £60 for a year</b>. Clock stops on Pause / Sold.</p>
          <p style={{ margin: '6px 0' }}>• Call: <b>FREE</b>. Viewing: <b>£30 refundable if buyer doesn’t like the car — or FREE if you choose free viewing</b>. You decide.</p>
          <p style={{ margin: '6px 0' }}>• Commission: <b>£0 ever</b>.</p>
        </div>

        <h3 style={{ color: '#166534' }}>Perfect for</h3>
        <p>Private sellers in Preston & North West, small dealers who want qualified leads, anyone who’s sick of no-shows and low-ballers.</p>
        <p><Link href="/add-car" style={{ color: '#15803d', fontWeight: 'bold' }}>Advertise My Car Free →</Link></p>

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