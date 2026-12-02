import SaveSearchButton from './components/SaveSearchButton'
import SaveButton from './components/SaveButton'
import { supabase } from '../lib/supabase'
import Link from 'next/link'
import AuthGate from './components/AuthGate'

export default async function Home({ searchParams }: any) {
  const sp = await searchParams
  const q = sp?.q || ''
  const brand = sp?.brand || ''
  const model = sp?.model || ''
  const maxPrice = Number(sp?.maxPrice || 999999)
  const minPrice = Number(sp?.minPrice || 0)
  const maxMileage = Number(sp?.maxMileage || 999999)
  const minMileage = Number(sp?.minMileage || 0)
  const minYear = Number(sp?.minYear || 0)
  const maxYear = Number(sp?.maxYear || 9999)
  let query = supabase.from('listings').select('*').lte('price', maxPrice).gte('price', minPrice).lte('mileage', maxMileage).gte('mileage', minMileage).gte('year', minYear).lte('year', maxYear)
  if (q) query = query.ilike('title', `%${q}%`)
  if (brand) query = query.ilike('title', `%${brand}%`)
  if (model) query = query.ilike('title', `%${model}%`)
  const { data: listings } = await query
  return (
    <main style={{ fontFamily: 'sans-serif', padding: 24, maxWidth: 1100, margin: '0 auto', background: '#f0fdf4', minHeight: '100vh' }}>
      <h1 style={{ fontSize: 32, marginBottom: 4, color: '#15803d' }}>CarFriendly</h1>
      <p style={{ color: '#555', marginTop: 0 }}>Car Buying, The Friendly Way. No Tyrekickers. Only Real Buyers.</p>
      <p style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <a href="/sell-my-car-free" style={{ background: '#0070f3', color: 'white', padding: '10px 16px', borderRadius: 8, textDecoration: 'none' }}>Sell My Car Free</a>
        <a href="/how-it-works" style={{ background: '#fff', color: '#111', padding: '10px 16px', borderRadius: 8, textDecoration: 'none', border: '1px solid #111' }}>How It Works / Fees</a>
        <a href="/advertise-car-for-sale" style={{ background: '#111', color: 'white', padding: '10px 16px', borderRadius: 8, textDecoration: 'none' }}>Advertise Car For Sale</a>
        <a href="/sell-my-car-fast" style={{ background: '#00a651', color: 'white', padding: '10px 16px', borderRadius: 8, textDecoration: 'none' }}>Sell My Car Fast</a>
      </p>
      <p style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <a href="/buy-a-car-preston" style={{ background: '#111', color: 'white', padding: '10px 16px', borderRadius: 8, textDecoration: 'none' }}>Buy a Car in Preston</a>
        <a href="/cars-for-sale-near-me" style={{ background: '#444', color: 'white', padding: '10px 16px', borderRadius: 8, textDecoration: 'none' }}>Cars For Sale Near Me</a>
        <a href="/cheap-finance-car" style={{ background: '#6b21a8', color: 'white', padding: '10px 16px', borderRadius: 8, textDecoration: 'none' }}>Cheap Finance Car</a>
      </p>
      <p><a href="/add-car" style={{ background: '#0070f3', color: 'white', padding: '10px 16px', borderRadius: 8, textDecoration: 'none' }}>+ List My Car Free</a> | <a href="/login">Log In</a> | <a href="/saved">♥ My Saved Cars</a> | <a href="/garage">🏠 My Garage</a> | <a href="/seller">🏪 Seller Dashboard</a></p>

      {/* --- CAR SEARCH FILTERS - GREEN --- */}
      <form method="get" style={{ background: '#dcfce7', border: '1px solid #86efac', padding: 20, borderRadius: 12, margin: '20px 0', display: 'flex', gap: 16, flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: 150 }}>
          <label style={{ fontSize: 12, fontWeight: 'bold', color: '#166534' }}>BRAND</label>
          <select name="brand" defaultValue={brand} style={{ width: '100%', padding: 12, borderRadius: 8, border: '1px solid #86efac', marginTop: 6 }}>
            <option value="">All Brands</option>
            <option value="【entity-tesla¦canonical_name=tesla】">【entity-tesla¦canonical_name=tesla】</option>
            <option value="【entity-ford¦canonical_name=ford】">【entity-ford¦canonical_name=ford】</option>
            <option value="【entity-bmw¦canonical_name=bmw】">【entity-bmw¦canonical_name=bmw】</option>
            <option value="【entity-audi¦canonical_name=audi】">【entity-audi¦canonical_name=audi】</option>
          </select>
        </div>
        <div style={{ flex: 1, minWidth: 150 }}>
          <label style={{ fontSize: 12, fontWeight: 'bold', color: '#166534' }}>MODEL</label>
          <select name="model" defaultValue={model} style={{ width: '100%', padding: 12, borderRadius: 8, border: '1px solid #86efac', marginTop: 6 }}>
            <option value="">All Models</option>
            <option value="Model 3">Model 3</option>
            <option value="Focus">Focus</option>
            <option value="3 Series">3 Series</option>
            <option value="A3">A3</option>
          </select>
        </div>
        <div style={{ flex: 1, minWidth: 130 }}>
          <label style={{ fontSize: 12, fontWeight: 'bold', color: '#166534' }}>MIN YEAR</label>
          <select name="minYear" defaultValue={sp?.minYear || ''} style={{ width: '100%', padding: 12, borderRadius: 8, border: '1px solid #86efac', marginTop: 6 }}>
            <option value="">Any</option>
            <option value="2019">2019+</option>
            <option value="2020">2020+</option>
            <option value="2021">2021+</option>
          </select>
        </div>
        <div style={{ flex: 1, minWidth: 130 }}>
          <label style={{ fontSize: 12, fontWeight: 'bold', color: '#166534' }}>MAX YEAR</label>
          <select name="maxYear" defaultValue={sp?.maxYear || ''} style={{ width: '100%', padding: 12, borderRadius: 8, border: '1px solid #86efac', marginTop: 6 }}>
            <option value="">Any</option>
            <option value="2019">Up to 2019</option>
            <option value="2020">Up to 2020</option>
            <option value="2021">Up to 2021</option>
          </select>
        </div>
        <div style={{ flex: 1, minWidth: 130 }}>
          <label style={{ fontSize: 12, fontWeight: 'bold', color: '#166534' }}>MIN PRICE</label>
          <input name="minPrice" type="number" defaultValue={sp?.minPrice || ''} placeholder="Min price £" style={{ width: '100%', padding: 12, fontSize: 15, borderRadius: 8, border: '1px solid #86efac', marginTop: 6 }} />
        </div>
        <div style={{ flex: 1, minWidth: 130 }}>
          <label style={{ fontSize: 12, fontWeight: 'bold', color: '#166534' }}>MAX PRICE</label>
          <input name="maxPrice" type="number" defaultValue={sp?.maxPrice || ''} placeholder="Max price £" style={{ width: '100%', padding: 12, fontSize: 15, borderRadius: 8, border: '1px solid #86efac', marginTop: 6 }} />
        </div>
        <div style={{ flex: 1, minWidth: 130 }}>
          <label style={{ fontSize: 12, fontWeight: 'bold', color: '#166534' }}>MIN MILEAGE</label>
          <input name="minMileage" type="number" defaultValue={sp?.minMileage || ''} placeholder="Min mileage" style={{ width: '100%', padding: 12, fontSize: 15, borderRadius: 8, border: '1px solid #86efac', marginTop: 6 }} />
        </div>
        <div style={{ flex: 1, minWidth: 130 }}>
          <label style={{ fontSize: 12, fontWeight: 'bold', color: '#166534' }}>MAX MILEAGE</label>
          <input name="maxMileage" type="number" defaultValue={sp?.maxMileage || ''} placeholder="Max mileage" style={{ width: '100%', padding: 12, fontSize: 15, borderRadius: 8, border: '1px solid #86efac', marginTop: 6 }} />
        </div>
        <div style={{ flex: 2, minWidth: 200 }}>
          <label style={{ fontSize: 12, fontWeight: 'bold', color: '#166534' }}>SEARCH</label>
          <input name="q" defaultValue={q} placeholder="Search e.g. Model 3" style={{ width: '100%', padding: 12, borderRadius: 8, border: '1px solid #86efac', marginTop: 6 }} />
        </div>
        <div style={{ display: 'flex', gap: 12, alignItems: 'flex-end' }}>
          <button type="submit" style={{ padding: '12px 20px', background: '#15803d', color: 'white', border: 'none', borderRadius: 8, fontWeight: 'bold', cursor: 'pointer' }}>Search</button>
          <a href="/" style={{ padding: '12px 12px', textDecoration: 'none', color: '#555', background: 'white', borderRadius: 8, border: '1px solid #ccc' }}>Clear</a>
        </div>
      </form>
      <SaveSearchButton q={q} maxPrice={sp?.maxPrice} maxMileage={sp?.maxMileage} minYear={sp?.minYear} />
      <AuthGate>
        <h2>Live Cars From Database: {listings?.length} {q && `(for "${q}")`} {brand && `• ${brand}`} {model && `• ${model}`}</h2>
        {(listings || []).length === 0 && <p>No cars match those filters.</p>}
        {listings?.map((car: any) => (
          <Link key={car.id} href={`/car/${car.id}`} style={{ textDecoration: 'none', color: 'black' }}>
            <div style={{ display: 'flex', gap: 16, border: '1px solid #bbf7d0', background: 'white', padding: 16, marginBottom: 16, borderRadius: 12 }}>
              {car.image_url ? (<img src={car.image_url} alt={car.title} style={{ width: 180, height: 120, objectFit: 'cover', borderRadius: 8 }} />) : (<div style={{ width: 180, height: 120, background: '#dcfce7', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40 }}>🚗</div>)}
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}><SaveButton listingId={car.id} /></div>
                <h3 style={{ margin: '0 0 6px' }}>{car.title}</h3>
                <p style={{ margin: '0 0 6px', color: '#333' }}>{car.year} • {car.mileage} miles • {car.postcode}</p>
                <p style={{ margin: '0 0 10px', fontSize: 22, fontWeight: 'bold', color: '#15803d' }}>£{car.price}</p>
                <p style={{ margin: 0, fontSize: 14, background: '#f0fdf4', border: '1px solid #bbf7d0', padding: '8px 10px', borderRadius: 6 }}>🔒 Offer £{car.offer_min}+ to unlock slots | 📞 Call {Number(car.slot_fee_call) === 0 ? 'FREE' : '£' + car.slot_fee_call} | 👀 Viewing £{car.slot_fee_viewing} — Click to make offer →</p>
              </div>
            </div>
          </Link>
        ))}
      </AuthGate>

      {/* --- FOOTER --- */}
      <footer style={{ marginTop: 40, padding: '24px 16px', background: '#14532d', borderRadius: 12, color: 'white', textAlign: 'center' }}>
        <p style={{ margin: '0 0 12px', fontWeight: 'bold', fontSize: 18 }}>CarFriendly</p>
        <p style={{ margin: '0 0 12px', color: '#dcfce7' }}>Car Buying, The Friendly Way. No commission. £1/day max £60.</p>
        <p style={{ margin: 0, display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link href="/how-it-works" style={{ color: 'white' }}>How It Works / Fees</Link>
          <Link href="/terms" style={{ color: 'white' }}>Terms & Contact</Link>
          <Link href="/about" style={{ color: 'white' }}>Why CarFriendly</Link>
          <Link href="/privacy" style={{ color: 'white' }}>Privacy</Link>
        </p>
        <p style={{ margin: '16px 0 0', fontSize: 13, color: '#bbf7d0' }}>Contact: abc@carfriendly.com • © 2026 CarFriendly</p>
      </footer>
    </main>
  )
}