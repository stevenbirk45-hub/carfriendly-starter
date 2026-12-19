import Link from 'next/link'

export default function Page() {
  return (
    <main style={{ fontFamily: 'sans-serif', padding: 24, maxWidth: 1100, margin: '0 auto', background: '#f0fdf4', minHeight: '100vh' }}>
      <p><Link href="/">← Back to CarFriendly</Link></p>
      <h1 style={{ fontSize: 38, lineHeight: 1.1, color: '#15803d' }}>Sell My Car Free — No Upfront Fees in Preston</h1>
      <p style={{ fontSize: 18, color: '#333' }}>List your car free. £1/day accrues, only billed when it sells, you end it, or after a year. Max £60 for a year. No tyrekickers — buyers must make a real offer to unlock your phone and slots.</p>

      <div style={{ background: '#14532d', color: 'white', padding: '12px 16px', borderRadius: 12, marginBottom: 16, textAlign: 'center' }}>
        <b>🎄 Christmas & New Year Offer:</b> Pay no £1/day until 15 January 2027. List your car free until then.
      </div>

      <Link href="/add-car" style={{ display: 'inline-block', background: '#15803d', color: 'white', padding: '14px 24px', borderRadius: 8, textDecoration: 'none', fontWeight: 'bold', fontSize: 18 }}>List My Car Free →</Link>

      <h2 style={{ marginTop: 32, color: '#166534' }}>How it works</h2>
      <ol style={{ fontSize: 17, lineHeight: 1.7 }}>
        <li><b>List in 2 minutes</b> — photos, price, postcode, lowest offer you&apos;ll consider.</li>
        <li><b>Set your Offer Gate</b> — e.g. asking £8,950, auto-reject below £8,200. Low offers never reach you.</li>
        <li><b>Pick your slots</b> — you choose when you take Calls and Viewings. Mon-Sun, any time.</li>
        <li><b>Buyer pays a slot fee to book</b> — Call Free, Viewing £30 refundable if they don’t like the car (or FREE if you made viewing free). Credited off price if they buy. Kept by you only if they no-show.</li>
        <li><b>Sell via Partner Bank Escrow</b> — buyer pays the bank, not you. Bank holds it for 24hr cooling-off, then auto-releases. No commission on any sale. Seller pays only the £1/day listing fee, max £60 for a year.</li>
      </ol>

      <div style={{ background: '#dcfce7', border: '1px solid #86efac', padding: 16, borderRadius: 12 }}>
        <h3 style={{ marginTop: 0, color: '#166534' }}>What it costs</h3>
        <p style={{ marginBottom: 0 }}>Free to list. £1/day while live, billed at the end. Max £60 for a year. Pause anytime — clock stops. £0 commission.</p>
      </div>

      <h3 style={{ color: '#166534' }}>Why sellers in Preston use CarFriendly</h3>
      <p>No cold calls. No “what’s your lowest price mate?” messages. No no-shows — they’ve paid to turn up. You stay in control of when and who sees the car.</p>
      <p><Link href="/add-car">List My Car Free →</Link> | <Link href="/sell-my-car-fast">Need it gone fast?</Link></p>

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