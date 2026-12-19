import Link from 'next/link'

export default function PrivacyPage() {
  return (
    <main style={{ fontFamily: 'sans-serif', padding: 24, maxWidth: 1100, margin: '0 auto', background: '#f0fdf4', minHeight: '100vh', lineHeight: 1.6 }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <p><Link href="/">Back to cars</Link></p>
        <h1 style={{ color: '#15803d' }}>Privacy Policy</h1>
        <p style={{ color: '#555' }}>Plain wording. We only collect what we need to run CarFriendly.</p>

        <div style={{ background: 'white', border: '1px solid #bbf7d0', padding: 20, borderRadius: 12, marginBottom: 16 }}>
          <h2 style={{ marginTop: 0, color: '#166534' }}>1. What we collect</h2>
          <ul>
            <li><b>Account:</b> your email when you sign up / log in.</li>
            <li><b>Listings:</b> car title, description, price, mileage, year, postcode, lowest offer, and photo URL you provide.</li>
            <li><b>Offers & Bookings:</b> your name / email, offer amount, slot type, slot date/time, and booking status.</li>
            <li><b>Messages:</b> emails you send us at abc@carfriendly.com.</li>
          </ul>
        </div>

        <div style={{ background: '#dcfce7', border: '1px solid #86efac', padding: 20, borderRadius: 12, marginBottom: 16 }}>
          <h2 style={{ marginTop: 0, color: '#166534' }}>2. What we do NOT collect</h2>
          <ul style={{ marginBottom: 0 }}>
            <li>We do <b>not</b> collect card details. Payments go via partner bank escrow.</li>
            <li>We do <b>not</b> sell your data.</li>
            <li>We do <b>not</b> share your data for advertising.</li>
          </ul>
        </div>

        <div style={{ background: 'white', border: '1px solid #bbf7d0', padding: 20, borderRadius: 12, marginBottom: 16 }}>
          <h2 style={{ marginTop: 0, color: '#166534' }}>3. How we use your data</h2>
          <ul style={{ marginBottom: 0 }}>
            <li>To show your listings to buyers.</li>
            <li>To show your bookings to you and to the seller of that car.</li>
            <li>To reply to your emails and fix problems.</li>
            <li>To calculate your £1/day listing fee, max £60 for a year.</li>
          </ul>
        </div>

        <div style={{ background: 'white', border: '1px solid #bbf7d0', padding: 20, borderRadius: 12, marginBottom: 16 }}>
          <h2 style={{ marginTop: 0, color: '#166534' }}>4. Who sees your data</h2>
          <ul style={{ marginBottom: 0 }}>
            <li>Buyers see your listing details and your slot times - not your private email unless you share it in a booking.</li>
            <li>Sellers see the buyer&apos;s name / email and offer for bookings on their car only.</li>
            <li>Our hosting providers (Vercel, Supabase) store the data to run the site. They do not sell it.</li>
          </ul>
        </div>

        <div style={{ background: 'white', border: '1px solid #bbf7d0', padding: 20, borderRadius: 12, marginBottom: 16 }}>
          <h2 style={{ marginTop: 0, color: '#166534' }}>5. How long we keep it</h2>
          <p style={{ marginBottom: 0 }}>We keep listings and bookings while your account is active, and for a short time after you delete them in case you need a record. Email us to ask for deletion.</p>
        </div>

        <div style={{ background: 'white', border: '1px solid #bbf7d0', padding: 20, borderRadius: 12, marginBottom: 16 }}>
          <h2 style={{ marginTop: 0, color: '#166534' }}>6. Your rights</h2>
          <p>You can ask us to:</p>
          <ul>
            <li>Show you what we hold about you</li>
            <li>Fix a mistake</li>
            <li>Delete your account / listings / bookings</li>
          </ul>
          <p style={{ marginBottom: 0 }}>Email: <b>abc@carfriendly.com</b> - we aim to reply within 1 working day.</p>
        </div>

        <div style={{ background: 'white', border: '1px solid #bbf7d0', padding: 20, borderRadius: 12, marginBottom: 16 }}>
          <h2 style={{ marginTop: 0, color: '#166534' }}>7. Cookies</h2>
          <p style={{ marginBottom: 0 }}>We use only essential cookies to keep you logged in and to keep the site working. No tracking for ads.</p>
        </div>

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