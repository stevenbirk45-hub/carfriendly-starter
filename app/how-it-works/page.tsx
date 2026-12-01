export default function HowItWorks() {
  return (
    <main style={{ fontFamily: 'sans-serif', padding: 24, maxWidth: 800, margin: '0 auto' }}>
      <h1>How CarFriendly Works</h1>
      <p>Car Buying, The Friendly Way. No Tyrekickers. Only Real Buyers.</p>

      <h2>For Sellers — Free To List</h2>
      <p><b>1. List free.</b> Add your car, photos, price, and your lowest offer. No upfront fee.</p>
      <p><b>2. £1 / day while it’s live.</b> It accrues while your car is live, billed at the end when it sells. Max £60. Pause anytime — the clock stops when paused.</p>
      <p><b>3. Commission only if it sells — based on how long it took:</b></p>
      <ul>
        <li>1-7 days: 0.9%</li>
        <li>8-21 days: 1.4%</li>
        <li>22-45 days: 1.9%</li>
        <li>46+ days: 2.2%</li>
      </ul>
      <p>Capped at £499. Faster sale = lower commission.</p>

      <h2>For Buyers — Prove You’re Serious</h2>
      <p><b>1. Make an offer.</b> Your offer must be at or above the seller’s minimum, and it’s subject to viewing.</p>
      <p><b>2. Book a slot.</b> Call is FREE. Viewing is £30.</p>
      <p><b>3. Slot fee rules:</b></p>
      <ul>
        <li>Credited back if you buy the car</li>
        <li>Refunded if you turn up and don’t buy</li>
        <li>Kept by the seller only if you don’t show up</li>
      </ul>

      <h2>Money — Safe, Never Touched By Us</h2>
      <p>Money goes through a partner bank escrow account. CarFriendly never touches your money. 24-hour cooling-off after you buy.</p>

      <p style={{ marginTop: 24 }}>
        <a href="/add-car" style={{ background: '#0070f3', color: 'white', padding: '12px 18px', borderRadius: 8, textDecoration: 'none' }}>+ List My Car Free</a>{' '}
        <a href="/" style={{ background: '#111', color: 'white', padding: '12px 18px', borderRadius: 8, textDecoration: 'none' }}>Browse Cars</a>
      </p>
    </main>
  )
}