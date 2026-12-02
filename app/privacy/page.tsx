import Link from 'next/link'

export default function PrivacyPage() {
  return (
    <main style={{ fontFamily: 'sans-serif', padding: 24, maxWidth: 800, margin: '0 auto', lineHeight: 1.6 }}>
      <p><Link href="/">Back to cars</Link></p>
      <h1>Privacy Policy</h1>
      <p style={{ color: '#555' }}>Plain wording. We only collect what we need to run CarFriendly.</p>

      <h2>1. What we collect</h2>
      <ul>
        <li><b>Account:</b> your email when you sign up / log in.</li>
        <li><b>Listings:</b> car title, description, price, mileage, year, postcode, lowest offer, and photo URL you provide.</li>
        <li><b>Offers & Bookings:</b> your name / email, offer amount, slot type, slot date/time, and booking status.</li>
        <li><b>Messages:</b> emails you send us at abc@carfriendly.com.</li>
      </ul>

      <h2>2. What we do NOT collect</h2>
      <ul>
        <li>We do <b>not</b> collect card details. Payments go via partner bank escrow.</li>
        <li>We do <b>not</b> sell your data.</li>
        <li>We do <b>not</b> share your data for advertising.</li>
      </ul>

      <h2>3. How we use your data</h2>
      <ul>
        <li>To show your listings to buyers.</li>
        <li>To show your bookings to you and to the seller of that car.</li>
        <li>To reply to your emails and fix problems.</li>
        <li>To calculate your £1/day listing fee, max £60.</li>
      </ul>

      <h2>4. Who sees your data</h2>
      <ul>
        <li>Buyers see your listing details and your slot times - not your private email unless you share it in a booking.</li>
        <li>Sellers see the buyer&apos;s name / email and offer for bookings on their car only.</li>
        <li>Our hosting providers (Vercel, Supabase) store the data to run the site. They do not sell it.</li>
      </ul>

      <h2>5. How long we keep it</h2>
      <p>We keep listings and bookings while your account is active, and for a short time after you delete them in case you need a record. Email us to ask for deletion.</p>

      <h2>6. Your rights</h2>
      <p>You can ask us to:</p>
      <ul>
        <li>Show you what we hold about you</li>
        <li>Fix a mistake</li>
        <li>Delete your account / listings / bookings</li>
      </ul>
      <p>Email: <b>abc@carfriendly.com</b> - we aim to reply within 1 working day.</p>

      <h2>7. Cookies</h2>
      <p>We use only essential cookies to keep you logged in and to keep the site working. No tracking for ads.</p>

      <p style={{ marginTop: 32 }}>
        <Link href="/" style={{ background: '#111', color: 'white', padding: '10px 16px', borderRadius: 8, textDecoration: 'none' }}>Back to cars</Link>
      </p>
    </main>
  )
}