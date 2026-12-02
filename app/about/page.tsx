import Link from 'next/link'

export default function AboutPage() {
  return (
    <main style={{ fontFamily: 'sans-serif', padding: 24, maxWidth: 800, margin: '0 auto', lineHeight: 1.6 }}>
      <p><Link href="/">Back to cars</Link></p>
      <h1>Why CarFriendly?</h1>
      <p style={{ color: '#555', fontSize: 18 }}>Selling a car should be simple, honest, and cheap. No commission. No games.</p>

      <h2>The problem we saw</h2>
      <p>Most car sites charge sellers thousands in commission or fees, hide the real price, and let time-wasters book viewings with no commitment.</p>
      <p>Buyers waste weekends. Sellers waste evenings. Everyone loses trust.</p>

      <h2>How CarFriendly is different</h2>
      <ul>
        <li><b>No commission - ever.</b> Seller keeps 100% of the sale price.</li>
        <li><b>£1/day, max £60.</b> That&apos;s it. Pause anytime and the clock stops.</li>
        <li><b>Pre-qualified offers first.</b> Buyers must make a real offer before they can book. No tyre-kickers.</li>
        <li><b>Call FREE / Viewing £30.</b> Viewing fee is credited if they buy, refunded if they turn up but don&apos;t buy, kept only on no-show.</li>
        <li><b>Money in escrow.</b> Partner bank holds the money. 24-hour cooling-off. CarFriendly never touches your money.</li>
      </ul>

      <h2>How it works</h2>
      <p><b>1. Seller lists free</b> - title, price, mileage, postcode, lowest offer.</p>
      <p><b>2. Buyer makes an offer</b> - must be at or above the seller&apos;s lowest offer to unlock slots.</p>
      <p><b>3. Buyer books</b> - Call FREE or Viewing £30.</p>
      <p><b>4. You meet / talk</b> - offer is subject to viewing.</p>
      <p><b>5. You agree & pay via escrow</b> - safe, with 24hr cooling-off.</p>

      <h2>Our promise</h2>
      <p>Plain wording. No hidden fees. No commission. If something goes wrong, email us and a real person will help.</p>

      <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', padding: '16px', borderRadius: 12 }}>
        <p style={{ margin: '0 0 6px' }}><b>Contact:</b> abc@carfriendly.com</p>
        <p style={{ margin: 0 }}>We aim to reply within 1 working day.</p>
      </div>

      <p style={{ marginTop: 32, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <Link href="/" style={{ background: '#00a651', color: 'white', padding: '10px 16px', borderRadius: 8, textDecoration: 'none', fontWeight: 'bold' }}>Browse Cars</Link>
        <Link href="/add-car" style={{ background: '#111', color: 'white', padding: '10px 16px', borderRadius: 8, textDecoration: 'none' }}>List Your Car Free</Link>
        <Link href="/terms" style={{ background: 'white', border: '1px solid #ccc', padding: '10px 16px', borderRadius: 8, textDecoration: 'none', color: '#111' }}>Terms & Contact</Link>
      </p>
    </main>
  )
}