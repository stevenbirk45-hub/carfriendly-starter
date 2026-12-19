import Link from 'next/link'

export default function HowItWorks() {
  return (
    <main style={{ fontFamily: 'sans-serif', padding: 24, maxWidth: 1100, margin: '0 auto', background: '#f0fdf4', minHeight: '100vh' }}>
      <p><Link href="/">← Back to CarFriendly</Link></p>
      <h1 style={{ color: '#15803d' }}>How CarFriendly Works</h1>
      <p>Car Buying, The Friendly Way. No Tyrekickers. Only Real Buyers.</p>

      <div style={{ background: '#14532d', color: 'white', padding: '12px 16px', borderRadius: 12, marginBottom: 16, textAlign: 'center' }}>
        <b>🎄 Christmas & New Year Offer:</b> Pay no £1/day until 15 January 2027. List your car free until then.
      </div>

      <div style={{ background: 'white', border: '1px solid #bbf7d0', padding: 20, borderRadius: 12, marginBottom: 16 }}>
        <h2 style={{ marginTop: 0, color: '#166534' }}>For Sellers — Free To List</h2>
        <p><b>1. List free.</b> Add your car, photos, price, and your lowest offer. No upfront fee.</p>
        <p style={{ marginBottom: 0 }}><b>2. £1 / day while it’s live.</b> It accrues while your car is live, billed at the end when it sells. Max £60 for a year. Pause anytime — the clock stops when paused. Sold — clock stops too.</p>
      </div>

      <div style={{ background: '#dcfce7', border: '1px solid #86efac', padding: 20, borderRadius: 12, marginBottom: 16 }}>
        <h2 style={{ marginTop: 0, color: '#166534' }}>For Buyers — Prove You’re Serious</h2>
        <p><b>1. Make an offer.</b> Your offer must be at or above the seller’s minimum, and it’s subject to viewing.</p>
        <p><b>2. Book a slot.</b> Call is FREE. Viewing is £30 refundable if you don’t like the car — or FREE if seller made viewing free for that car. Seller decides.</p>
        <p><b>3. Viewing fee rules:</b></p>
        <ul style={{ marginBottom: 0 }}>
          <li>Credited back if you buy the car</li>
          <li>Refunded if you turn up and don’t buy</li>
          <li>Kept by the seller only if you don’t show up</li>
        </ul>
      </div>

      <div style={{ background: 'white', border: '1px solid #bbf7d0', padding: 20, borderRadius: 12 }}>
        <h2 style={{ marginTop: 0, color: '#166534' }}>Money — Safe, Never Touched By Us</h2>
        <p style={{ marginBottom: 0 }}>Money goes through a partner bank escrow account. CarFriendly never touches your money. 24-hour cooling-off after you buy.</p>
      </div>

      <p style={{ marginTop: 24 }}>
        <a href="/add-car" style={{ background: '#15803d', color: 'white', padding: '12px 18px', borderRadius: 8, textDecoration: 'none', fontWeight: 'bold' }}>+ List My Car Free</a>{' '}
        <a href="/" style={{ background: '#111', color: 'white', padding: '12px 18px', borderRadius: 8, textDecoration: 'none' }}>Browse Cars</a>
      </p>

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