import Link from 'next/link'

export default function AboutPage() {
  return (
    <main style={{ fontFamily: 'sans-serif', padding: 24, maxWidth: 1100, margin: '0 auto', background: '#f0fdf4', minHeight: '100vh', lineHeight: 1.6 }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <p><Link href="/">Back to cars</Link></p>
        <h1 style={{ color: '#15803d' }}>Why CarFriendly?</h1>
        <p style={{ color: '#555', fontSize: 18 }}>Selling a car should be simple, honest, and cheap. No commission. No games.</p>

        <div style={{ background: '#14532d', color: 'white', padding: '12px 16px', borderRadius: 12, marginBottom: 16, textAlign: 'center' }}>
          <b>🎄 Christmas & New Year Offer:</b> Pay no £1/day until 15 January 2027. List your car free until then.
        </div>

        <div style={{ background: 'white', border: '1px solid #bbf7d0', padding: 20, borderRadius: 12, marginBottom: 16 }}>
          <h2 style={{ marginTop: 0, color: '#166534' }}>The problem we saw</h2>
          <p>Most car sites charge sellers thousands in commission or fees, hide the real price, and let time-wasters book viewings with no commitment.</p>
          <p style={{ marginBottom: 0 }}>Buyers waste weekends. Sellers waste evenings. Everyone loses trust.</p>
        </div>

        <div style={{ background: '#dcfce7', border: '1px solid #86efac', padding: 20, borderRadius: 12, marginBottom: 16 }}>
          <h2 style={{ marginTop: 0, color: '#166534' }}>How CarFriendly is different</h2>
          <ul style={{ marginBottom: 0 }}>
            <li><b>No commission - ever.</b> Seller keeps 100% of the sale price.</li>
            <li><b>£1/day, max £60 for a year.</b> That&apos;s it. Pause anytime and the clock stops.</li>
            <li><b>Pre-qualified offers first.</b> Buyers must make a real offer before they can book. No tyre-kickers.</li>
            <li><b>Call FREE / Viewing £30 refundable if you don&apos;t like the car.</b> Viewing fee is credited if they buy, refunded if they turn up but don&apos;t buy, kept only on no-show. Seller decides - seller can also make Viewing FREE for their car.</li>
            <li><b>Money in escrow.</b> Partner bank holds the money. 24-hour cooling-off. CarFriendly never touches your money.</li>
          </ul>
        </div>

        <div style={{ background: 'white', border: '1px solid #bbf7d0', padding: 20, borderRadius: 12, marginBottom: 16 }}>
          <h2 style={{ marginTop: 0, color: '#166534' }}>How it works</h2>
          <p><b>1. Seller lists free</b> - title, price, mileage, postcode, lowest offer.</p>
          <p><b>2. Buyer makes an offer</b> - must be at or above the seller&apos;s lowest offer to unlock slots.</p>
          <p><b>3. Buyer books</b> - Call FREE or Viewing £30 refundable if you don&apos;t like the car (or FREE if seller made viewing free).</p>
          <p><b>4. You meet / talk</b> - offer is subject to viewing.</p>
          <p style={{ marginBottom: 0 }}><b>5. You agree & pay via escrow</b> - safe, with 24hr cooling-off.</p>
        </div>

        <div style={{ background: 'white', border: '1px solid #bbf7d0', padding: 20, borderRadius: 12, marginBottom: 16 }}>
          <h2 style={{ marginTop: 0, color: '#166534' }}>Our promise</h2>
          <p style={{ marginBottom: 0 }}>Plain wording. No hidden fees. No commission. If something goes wrong, email us and a real person will help.</p>
        </div>

        <div style={{ background: '#dcfce7', border: '1px solid #86efac', padding: 16, borderRadius: 12 }}>
          <p style={{ margin: '0 0 6px' }}><b>Contact:</b> carfriendlycare@gmail.com</p>
          <p style={{ margin: 0 }}>We aim to reply within 1 working day.</p>
        </div>

        <p style={{ marginTop: 32, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <Link href="/" style={{ background: '#15803d', color: 'white', padding: '10px 16px', borderRadius: 8, textDecoration: 'none', fontWeight: 'bold' }}>Browse Cars</Link>
          <Link href="/add-car" style={{ background: '#111', color: 'white', padding: '10px 16px', borderRadius: 8, textDecoration: 'none' }}>List Your Car Free</Link>
          <Link href="/terms" style={{ background: 'white', border: '1px solid #ccc', padding: '10px 16px', borderRadius: 8, textDecoration: 'none', color: '#111' }}>Terms & Contact</Link>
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
      </div>
    </main>
  )
}