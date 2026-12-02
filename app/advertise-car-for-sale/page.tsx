import Link from 'next/link'

export default function Page() {
  return (
    <main style={{ fontFamily: 'sans-serif', padding: 24, maxWidth: 1100, margin: '0 auto', background: '#f0fdf4', minHeight: '100vh' }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <p><Link href="/">← Back to CarFriendly</Link></p>
        <h1 style={{ fontSize: 38, lineHeight: 1.1, color: '#15803d' }}>Advertise Car For Sale — Reach Real Buyers, Not Time-Wasters</h1>
        <p style={{ fontSize: 18, color: '#333' }}>Your advert only goes to buyers who’ve made a qualifying offer. No public phone number. No open DMs. Your slots, your rules.</p>
        <Link href="/add-car" style={{ display: 'inline-block', background: '#15803d', color: 'white', padding: '14px 24px', borderRadius: 8, textDecoration: 'none', fontWeight: 'bold', fontSize: 18 }}>Advertise My Car →</Link>

        <h2 style={{ marginTop: 32, color: '#166534' }}>What your advert includes</h2>
        <ul style={{ fontSize: 17, lineHeight: 1.7 }}>
          <li>20 photos + 1 video + damage photo — buyers trust honest adverts</li>
          <li>Full filters: postcode / distance, price, mileage, year, fuel, transmission, body, colour, ULEZ, MOT, owners</li>
          <li>Offer Gate — you set auto-reject / review / auto-accept prices</li>
          <li>Call & Viewing slots you control — no one can book outside your slots</li>
          <li>Saved-search alerts — buyers looking for your exact car get pinged instantly</li>
        </ul>

        <div style={{ background: '#dcfce7', border: '1px solid #86efac', padding: 16, borderRadius: 12 }}>
          <h3 style={{ marginTop: 0, color: '#166534' }}>The CarFriendly difference</h3>
          <p style={{ marginBottom: 0 }}><b>Alternative Car Website</b> = pay to list, then you get 100 messages from tyrekickers. <b>CarFriendly</b> = free to list, buyers must prove they’re serious with an offer subject to viewing + an optional slot time fee set by seller before they can contact you.</p>
        </div>

        <h3 style={{ color: '#166534' }}>Perfect for</h3>
        <p>Private sellers in Preston & North West, small dealers who want qualified leads, anyone who’s sick of no-shows and low-ballers.</p>
        <p><Link href="/add-car" style={{ color: '#15803d', fontWeight: 'bold' }}>Advertise My Car Free →</Link></p>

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