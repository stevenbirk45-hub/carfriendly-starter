import Link from 'next/link'

export default function TermsPage() {
  return (
    <main style={{ fontFamily: 'sans-serif', padding: 24, maxWidth: 1100, margin: '0 auto', background: '#f0fdf4', minHeight: '100vh', lineHeight: 1.6 }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <p><Link href="/">Back to cars</Link></p>
        <h1 style={{ color: '#15803d' }}>Terms & Contact</h1>
        <p style={{ color: '#555' }}>Plain wording. No hidden fees. No commission ever.</p>

        <div style={{ background: '#14532d', color: 'white', padding: '12px 16px', borderRadius: 12, marginBottom: 16, textAlign: 'center' }}>
          <b>🎄 Christmas & New Year Offer:</b> Pay no £1/day until 15 January 2027. List your car free until then.
        </div>

        <div style={{ background: 'white', border: '1px solid #bbf7d0', padding: 20, borderRadius: 12, marginBottom: 16 }}>
          <h2 style={{ marginTop: 0, color: '#166534' }}>1. What CarFriendly is</h2>
          <p style={{ marginBottom: 0 }}>CarFriendly is a marketplace where sellers list cars and buyers make pre-qualified offers and book a Call or a Viewing. We do not sell cars ourselves and we never own your car.</p>
        </div>

        <div style={{ background: '#dcfce7', border: '1px solid #86efac', padding: 20, borderRadius: 12, marginBottom: 16 }}>
          <h2 style={{ marginTop: 0, color: '#166534' }}>2. No commission - ever</h2>
          <p style={{ marginBottom: 0 }}><b>We take 0% commission.</b> The seller keeps 100% of the sale price. The buyer pays the agreed price to the seller. CarFriendly never takes a cut of the sale.</p>
        </div>

        <div style={{ background: 'white', border: '1px solid #bbf7d0', padding: 20, borderRadius: 12, marginBottom: 16 }}>
          <h2 style={{ marginTop: 0, color: '#166534' }}>3. Listing fee - £1/day, max £60 for a year</h2>
          <ul style={{ marginBottom: 0 }}>
            <li>Seller pays <b>£1 per day</b> while the advert is live.</li>
            <li>Max <b>£60 for a year</b> - the fee caps at £60, even if the car stays live for up to a year.</li>
            <li>Clock <b>stops</b> when you Pause the advert or mark it Sold.</li>
            <li>Clock <b>restarts</b> when you Resume.</li>
            <li>Billed at the end of the listing.</li>
            <li>Listing is free to create. You only pay for days live.</li>
            <li><b>🎄 Christmas Offer:</b> Pay no £1/day until 15 January 2027.</li>
          </ul>
        </div>

        <div style={{ background: 'white', border: '1px solid #bbf7d0', padding: 20, borderRadius: 12, marginBottom: 16 }}>
          <h2 style={{ marginTop: 0, color: '#166534' }}>4. Calls & Viewings</h2>
          <ul style={{ marginBottom: 0 }}>
            <li><b>Call - FREE.</b> Buyer makes an offer, books a Call slot, talks to the seller.</li>
            <li><b>Viewing - £30 refundable if you don’t like the car, or FREE if seller made viewing free.</b> Seller decides for each car. Buyer makes an offer, books a Viewing slot, meets to see the car.</li>
            <li>All offers are <b>subject to viewing</b> unless buyer and seller agree otherwise in writing.</li>
          </ul>
        </div>

        <div style={{ background: 'white', border: '1px solid #bbf7d0', padding: 20, borderRadius: 12, marginBottom: 16 }}>
          <h2 style={{ marginTop: 0, color: '#166534' }}>5. Viewing slot fee - what happens to the £30</h2>
          <p style={{ fontSize: 14, color: '#555' }}>Only applies when seller chose to charge £30 for Viewing. If seller made Viewing FREE, no fee rules apply.</p>
          <ul style={{ marginBottom: 0 }}>
            <li><b>If buyer buys the car:</b> the £30 is <b>credited</b> - taken off the price / counted towards the purchase.</li>
            <li><b>If buyer turns up but does not buy:</b> the £30 is <b>refunded</b> to the buyer.</li>
            <li><b>If buyer does not turn up (no-show):</b> the £30 is <b>kept</b> - to cover the seller&apos;s time.</li>
            <li>Call slots are always FREE, so no fee rules apply.</li>
          </ul>
        </div>

        <div style={{ background: 'white', border: '1px solid #bbf7d0', padding: 20, borderRadius: 12, marginBottom: 16 }}>
          <h2 style={{ marginTop: 0, color: '#166534' }}>6. Money & escrow</h2>
          <p>Money for the car is held by a <b>partner bank escrow</b> account. CarFriendly never touches your money and never holds it in our own account.</p>
          <p style={{ marginBottom: 0 }}>The buyer&apos;s payment is released to the seller only after the sale is confirmed and the cooling-off period has passed.</p>
        </div>

        <div style={{ background: 'white', border: '1px solid #bbf7d0', padding: 20, borderRadius: 12, marginBottom: 16 }}>
          <h2 style={{ marginTop: 0, color: '#166534' }}>7. 24-hour cooling-off</h2>
          <p style={{ marginBottom: 0 }}>After a purchase is agreed, the buyer has <b>24 hours cooling-off</b> to change their mind. If they cancel within 24 hours, the sale is cancelled and money is returned under the escrow rules.</p>
        </div>

        <div style={{ background: 'white', border: '1px solid #bbf7d0', padding: 20, borderRadius: 12, marginBottom: 16 }}>
          <h2 style={{ marginTop: 0, color: '#166534' }}>8. Buyer & Seller responsibilities</h2>
          <ul style={{ marginBottom: 0 }}>
            <li>Sellers must describe the car honestly - year, mileage, price, postcode, lowest offer, and any known faults.</li>
            <li>Buyers must turn up on time for booked slots or cancel in advance.</li>
            <li>Buyers must not use the site to contact sellers outside CarFriendly to avoid fees.</li>
            <li>Either side can report a problem to us - see Contact below.</li>
          </ul>
        </div>

        <div style={{ background: '#dcfce7', border: '1px solid #86efac', padding: 20, borderRadius: 12, marginBottom: 16 }}>
          <h2 style={{ marginTop: 0, color: '#166534' }}>9. Contact us</h2>
          <p>For any question, problem, refund, or complaint:</p>
          <p style={{ margin: '0 0 6px' }}><b>Email:</b> carfriendlycare@gmail.com</p>
          <p style={{ margin: 0 }}>We aim to reply within 1 working day.</p>
        </div>

        <p>By using CarFriendly you agree to these terms.</p>

        <p style={{ marginTop: 32 }}>
          <Link href="/" style={{ background: '#15803d', color: 'white', padding: '10px 16px', borderRadius: 8, textDecoration: 'none', fontWeight: 'bold' }}>Back to cars</Link>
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