import Link from 'next/link'

export default function Page() {
  return (
    <main style={{ fontFamily: 'sans-serif', padding: 24, maxWidth: 1100, margin: '0 auto', background: '#f0fdf4', minHeight: '100vh' }}>
      <p><Link href="/">← Back to CarFriendly</Link></p>
      <h1 style={{ fontSize: 38, lineHeight: 1.1, color: '#15803d' }}>Sell My Car Fast — Get a Real Buyer This Week</h1>
      <p style={{ fontSize: 18, color: '#333' }}>Want it gone fast? Price it for a fast sale, set a low Offer Gate, and open lots of slots this week. Faster sale = Listing fee (£1/day, max £60 for a year)</p>

      <div style={{ background: '#14532d', color: 'white', padding: '12px 16px', borderRadius: 12, marginBottom: 16, textAlign: 'center' }}>
        <b>🎄 Christmas & New Year Offer:</b> Pay no £1/day until 15 January 2027. List your car free until then.
      </div>

      <Link href="/add-car" style={{ display: 'inline-block', background: '#15803d', color: 'white', padding: '14px 24px', borderRadius: 8, textDecoration: 'none', fontWeight: 'bold', fontSize: 18 }}>Sell My Car Fast →</Link>

      <h2 style={{ marginTop: 32, color: '#166534' }}>The 3-day fast-sale playbook</h2>
      <ol style={{ fontSize: 17, lineHeight: 1.7 }}>
        <li><b>Day 1 — List it today.</b> Photo, honest details, fair price. Set your Offer Gate £300-£500 below asking so real buyers unlock instantly.</li>
        <li><b>Day 1-2 — Open 6-8 slots.</b> 3 Calls + 3 Viewings across evenings and weekend. More slots = more chances to sell.</li>
        <li><b>Day 2-3 — Accept a qualifying offer, book a viewing.</b> Buyer’s £30 viewing fee is refundable if they don’t like the car — or FREE if you made viewing free — and credited off the price if they buy. If they buy, partner bank holds the money, 24hr cooling-off, then you get paid.</li>
      </ol>

      <div style={{ background: '#dcfce7', border: '1px solid #86efac', padding: 16, borderRadius: 12 }}>
        <h3 style={{ marginTop: 0, color: '#166534' }}>Why fast sellers win here</h3>
        <p style={{ marginBottom: 0 }}>Buyers who’ve already made an offer and paid a slot fee turn up. They’re not browsing — they’re buying. No “I’ll think about it” from 20 strangers.</p>
      </div>

      <h3 style={{ color: '#166534' }}>What if it doesn’t sell in 7 days?</h3>
      <p>You’re still only on £1/day. Drop the price a little, add more slots, or pause — clock stops. You’re never locked in.</p>
      <p><Link href="/add-car">List It Today — Free →</Link> | <Link href="/sell-my-car-free">Or list free with no rush</Link></p>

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