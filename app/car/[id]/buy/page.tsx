import { supabase } from '../../../../lib/supabase'
import Link from 'next/link'

export default async function BuyPage({ params, searchParams }: any) {
  const { id } = await params
  const sp = await searchParams
  const days = Number(sp?.days || 5)

  const { data: car } = await supabase.from('listings').select('*').eq('id', id).single()
  if (!car) return <main style={{ padding: 24 }}>Car not found. <Link href="/">Back</Link></main>

  // Seller decides viewing fee: if viewing_fee_required === false, viewing was FREE, so slot fee credited = £0
  const viewingFeeOn = (car as any)?.viewing_fee_required !== false
  const slotFeePaid = sp?.slotFee ? Number(sp.slotFee) : (viewingFeeOn ? 30 : 0)

  // No commission - CarFriendly model is £1/day listing fee only, max £60 for a year
  const commission = 0
  const listingFee = Math.min(days * 1, 60)
  const sellerGets = car.price
  const buyerStillToPay = car.price - slotFeePaid

  return (
    <main style={{ fontFamily: 'sans-serif', padding: 24, maxWidth: 700, margin: '0 auto', background: '#f0fdf4', minHeight: '100vh' }}>
      <p><Link href={`/car/${car.id}?offer=${car.offer_min}`}>← Back to {car.title}</Link></p>
      <h1 style={{ color: '#15803d' }}>Buy {car.title}</h1>
      <p>{car.year} • {car.mileage} miles • {car.postcode}</p>

      <div style={{ background: '#14532d', color: 'white', padding: '12px 16px', borderRadius: 12, marginBottom: 16, textAlign: 'center' }}>
        <b>🎄 Christmas & New Year Offer:</b> Seller pays no £1/day until 15 January 2027.
      </div>

      <div style={{ background: '#dcfce7', border: '1px solid #86efac', padding: 16, borderRadius: 12, marginBottom: 16 }}>
        <h3 style={{ marginTop: 0, color: '#166534' }}>🔒 Partner Bank Escrow — Site Never Touches Money</h3>
        <p style={{ margin: 0, fontSize: 14 }}>Your money goes to a partner bank, not to CarFriendly and not to the seller. The bank holds it. After delivery + 24hr cooling-off, the bank auto-releases it. No manual release by the site.</p>
      </div>

      <div style={{ border: '1px solid #bbf7d0', background: 'white', padding: 16, borderRadius: 12, marginBottom: 16 }}>
        <h3 style={{ color: '#166534' }}>How many days has this car been listed?</h3>
        <p style={{ fontSize: 14, color: '#555' }}>No commission. Seller pays only £1/day listing fee, max £60 for a year.</p>
        <form method="get" style={{ display: 'flex', gap: 8 }}>
          <input type="hidden" name="slotFee" value={slotFeePaid} />
          <input name="days" type="number" defaultValue={days} style={{ padding: 12, fontSize: 16, flex: 1, border: '1px solid #86efac', borderRadius: 8 }} />
          <button type="submit" style={{ padding: '12px 20px', background: '#15803d', color: 'white', border: 'none', borderRadius: 8, fontWeight: 'bold', cursor: 'pointer' }}>Recalculate</button>
        </form>
        <p style={{ fontSize: 13, marginTop: 8 }}>Listing fee = £1 x days listed, capped at £60 for a year. Example: 10 days = £10, 60+ days = £60. Paid separately to CarFriendly, not taken from the sale price.</p>
      </div>

      <div style={{ border: '1px solid #bbf7d0', background: 'white', padding: 16, borderRadius: 12 }}>
        <h3 style={{ color: '#166534' }}>💰 Escrow Breakdown</h3>
        <table style={{ width: '100%', fontSize: 16, borderCollapse: 'collapse' }}>
          <tbody>
            <tr><td style={{ padding: '8px 0', borderBottom: '1px solid #eee' }}>Asking price</td><td style={{ textAlign: 'right' }}>£{car.price.toLocaleString()}</td></tr>
            <tr><td style={{ padding: '8px 0', borderBottom: '1px solid #eee' }}>Viewing fee you already paid (credited off price)</td><td style={{ textAlign: 'right', color: 'green' }}>{slotFeePaid === 0 ? 'FREE — seller made viewing free' : '- £' + slotFeePaid}</td></tr>
            <tr><td style={{ padding: '8px 0', borderBottom: '1px solid #eee', fontWeight: 'bold' }}>You still pay to partner bank now</td><td style={{ textAlign: 'right', fontWeight: 'bold' }}>£{buyerStillToPay.toLocaleString()}</td></tr>
            <tr><td style={{ padding: '8px 0', borderBottom: '1px solid #eee' }}>Partner bank holds (24hr cooling-off after delivery)</td><td style={{ textAlign: 'right' }}>£{car.price.toLocaleString()}</td></tr>
            <tr><td style={{ padding: '8px 0', borderBottom: '1px solid #eee' }}>Listing fee — paid separately by seller (£1/day, max £60 for a year)</td><td style={{ textAlign: 'right' }}>£{listingFee.toFixed(2)}</td></tr>
            <tr><td style={{ padding: '8px 0', fontWeight: 'bold', color: 'green' }}>Seller receives after auto-release</td><td style={{ textAlign: 'right', fontWeight: 'bold', color: 'green' }}>£{sellerGets.toFixed(2)}</td></tr>
          </tbody>
        </table>
        <p style={{ fontSize: 13, color: '#555' }}>If you and the seller agree there&apos;s an issue after delivery, you sort it directly during the 24hrs. If no issue, bank auto-releases. No commission on any sale. Seller pays only the £1/day listing fee, max £60 for a year, separately.</p>
        <button style={{ width: '100%', padding: 16, fontSize: 18, background: '#15803d', color: 'white', border: 'none', borderRadius: 8, cursor: 'pointer', fontWeight: 'bold' }}>Pay £{buyerStillToPay.toLocaleString()} to Partner Bank Escrow (Demo — No Real Payment)</button>
        <p style={{ fontSize: 12, textAlign: 'center', color: '#888' }}>Demo button only. In the live site this connects to the partner bank, not to CarFriendly.</p>
      </div>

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