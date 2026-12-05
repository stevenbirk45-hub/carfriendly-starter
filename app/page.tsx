'use client'
import { useEffect, useState, useMemo } from 'react'
import { supabase } from '../lib/supabase'
import Link from 'next/link'

export default function Home() {
  const [cars, setCars] = useState<any[]>([])
  const [user, setUser] = useState<any>(null)
  const [savedIds, setSavedIds] = useState<string[]>([])
  const [showFilters, setShowFilters] = useState(false)
  const [brand, setBrand] = useState('')
  const [model, setModel] = useState('')
  const [yearFilter, setYearFilter] = useState('')
  const [trim, setTrim] = useState('')
  const [minYear, setMinYear] = useState('')
  const [maxYear, setMaxYear] = useState('')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [mileageBand, setMileageBand] = useState('')
  const [sort, setSort] = useState('recent')
  const [postcode, setPostcode] = useState('')
  const [distance, setDistance] = useState('')
  const [condition, setCondition] = useState('')
  const [sellerType, setSellerType] = useState('')
  const [bodyType, setBodyType] = useState('')
  const [colour, setColour] = useState('')
  const [doors, setDoors] = useState('')
  const [seats, setSeats] = useState('')
  const [gearbox, setGearbox] = useState('')
  const [fuel, setFuel] = useState('')
  const [engineSize, setEngineSize] = useState('')
  const [cylinders, setCylinders] = useState('')
  const [batteryRange, setBatteryRange] = useState('')
  const [mpg, setMpg] = useState('')
  const [tax, setTax] = useState('')
  const [insurance, setInsurance] = useState('')
  const [drivetrain, setDrivetrain] = useState('')
  const [keyword, setKeyword] = useState('')

  useEffect(() => {
    async function load() {
      const { data } = await supabase.from('listings').select('*').order('created_at', { ascending: false })
      setCars(data || [])
      const { data: { session } } = await supabase.auth.getSession()
      setUser(session?.user || null)
      try {
        const saved = JSON.parse(localStorage.getItem('saved_car_ids') || '[]')
        setSavedIds(Array.isArray(saved) ? saved : [])
      } catch { setSavedIds([]) }
    }
    load()
  }, [])

  async function signOut() {
    await supabase.auth.signOut()
    setUser(null)
    window.location.reload()
  }

  function toggleSave(e: any, carId: string) {
    e.preventDefault()
    e.stopPropagation()
    let next: string[]
    if (savedIds.includes(carId)) next = savedIds.filter(id => id !== carId)
    else next = [...savedIds, carId]
    setSavedIds(next)
    localStorage.setItem('saved_car_ids', JSON.stringify(next))
  }

  const firstName = useMemo(() => {
    if (!user) return ''
    const meta = user.user_metadata || {}
    const full = meta.first_name || meta.full_name || meta.name || ''
    if (full) return String(full).split(' ')[0]
    const email = user.email || ''
    if (email) {
      const part = email.split('@')[0].split('.')[0].split('_')[0]
      return part.charAt(0).toUpperCase() + part.slice(1)
    }
    return 'Friend'
  }, [user])

  // Clean make - trim spaces, so " Audi" and "Audi" match
  const getMake = (c: any) => String(c.make || String(c.title || '').split(' ')[0] || '').trim()
  const getModel = (c: any) => String(c.model || String(c.title || '').split(' ').slice(1).join(' ') || '').trim()

  const brands = useMemo(() => {
    const s = new Set(cars.map((c: any) => getMake(c)).filter(Boolean))
    return Array.from(s).sort()
  }, [cars])

  // *** FIX: Model only shows models for the chosen Make ***
  // No Make chosen -> Model list is EMPTY, dropdown disabled
  // Make = Audi -> Model list = ["A3"] only
  const models = useMemo(() => {
    if (!brand) return []
    const list = cars.filter((c: any) => getMake(c).toLowerCase() === brand.toLowerCase())
    const s = new Set(list.map((c: any) => getModel(c)).filter(Boolean))
    return Array.from(s).sort()
  }, [cars, brand])

  const years = useMemo(() => {
    const s = new Set(cars.map((c: any) => String(c.year)).filter(Boolean))
    return Array.from(s).sort((a: any, b: any) => Number(b) - Number(a))
  }, [cars])

  const filtered = useMemo(() => {
    let list = [...cars]
    if (brand) list = list.filter((c: any) => getMake(c).toLowerCase() === brand.toLowerCase())
    if (model) list = list.filter((c: any) => getModel(c).toLowerCase() === model.toLowerCase())
    if (yearFilter) list = list.filter((c: any) => String(c.year) === yearFilter)
    if (trim) list = list.filter((c: any) => String(c.trim || '').toLowerCase().includes(trim.toLowerCase()))
    if (minYear) list = list.filter((c: any) => Number(c.year) >= Number(minYear))
    if (maxYear) list = list.filter((c: any) => Number(c.year) <= Number(maxYear))
    if (minPrice) list = list.filter((c: any) => Number(c.price) >= Number(minPrice))
    if (maxPrice) list = list.filter((c: any) => Number(c.price) <= Number(maxPrice))
    if (mileageBand) {
      if (mileageBand === 'new') list = list.filter((c: any) => Number(c.mileage) < 100)
      if (mileageBand === 'under10k') list = list.filter((c: any) => Number(c.mileage) < 10000)
      if (mileageBand === '10k-25k') list = list.filter((c: any) => Number(c.mileage) >= 10000 && Number(c.mileage) < 25000)
      if (mileageBand === '25k-50k') list = list.filter((c: any) => Number(c.mileage) >= 25000 && Number(c.mileage) < 50000)
      if (mileageBand === '50k-100k') list = list.filter((c: any) => Number(c.mileage) >= 50000 && Number(c.mileage) < 100000)
      if (mileageBand === 'over100k') list = list.filter((c: any) => Number(c.mileage) >= 100000)
    }
    if (condition) list = list.filter((c: any) => String(c.condition || '').toLowerCase() === condition.toLowerCase())
    if (sellerType) list = list.filter((c: any) => String(c.seller_type || '').toLowerCase() === sellerType.toLowerCase())
    if (bodyType) list = list.filter((c: any) => String(c.body_type || '').toLowerCase() === bodyType.toLowerCase())
    if (colour) list = list.filter((c: any) => String(c.colour || '').toLowerCase() === colour.toLowerCase())
    if (doors) list = list.filter((c: any) => String(c.doors || '').replace(/[^0-9]/g, '') === doors)
    if (seats) list = list.filter((c: any) => String(c.seats || '').replace(/[^0-9]/g, '') === seats.replace('+', ''))
    if (gearbox) list = list.filter((c: any) => String(c.gearbox || '').toLowerCase() === gearbox.toLowerCase())
    if (fuel) {
      if (fuel === 'EV') list = list.filter((c: any) => String(c.fuel_type || '').toUpperCase() === 'EV')
      else if (fuel === 'Hybrid') list = list.filter((c: any) => String(c.fuel_type || '').toLowerCase().includes('hybrid') && !String(c.fuel_type || '').toLowerCase().includes('plug'))
      else if (fuel === 'Plug-in Hybrid') list = list.filter((c: any) => String(c.fuel_type || '').toLowerCase().includes('plug'))
      else list = list.filter((c: any) => String(c.fuel_type || '').toLowerCase() === fuel.toLowerCase())
    }
    if (engineSize) list = list.filter((c: any) => String(c.engine_size || '') === engineSize)
    if (cylinders) list = list.filter((c: any) => String(c.engine_cylinders || '') === cylinders || String(c.engine_cylinders || '') === cylinders + ' cylinder')
    if (batteryRange) {
      const map: any = { 'under150': '<150 miles', '150-250': '150 - 250 miles', '250-350': '250 - 350 miles', '350+': '>350 miles' }
      list = list.filter((c: any) => String(c.battery_range || '') === map[batteryRange])
    }
    if (mpg) {
      const map: any = { 'under30': '<30 mpg', '30-40': '30 - 40 mpg', '40-50': '40 - 50 mpg', '50-60': '50 - 60 mpg', '60+': '>60 mpg' }
      list = list.filter((c: any) => String(c.fuel_consumption || '') === map[mpg])
    }
    if (tax) {
      const map: any = { 'under50': '<£50', '50-100': '£50 - £100', '100-200': '£100 - £200', '200-400': '£200 - £400', '400+': '>£400' }
      list = list.filter((c: any) => String(c.tax_per_year || '') === map[tax])
    }
    if (insurance) {
      const map: any = { 'under10': '<10', '10-20': '10 - 20', '20-30': '20 - 30', '30-40': '30 - 40', '40-50': '40 - 50' }
      list = list.filter((c: any) => String(c.insurance_group || '') === map[insurance])
    }
    if (drivetrain) list = list.filter((c: any) => String(c.drivetrain || '').toUpperCase() === drivetrain.toUpperCase())
    if (keyword) {
      const words = keyword.toLowerCase().trim().split(/\s+/).filter(Boolean)
      list = list.filter((c: any) => {
        const hay = [c.title, c.make, c.model, c.trim, c.details, c.description, c.body_type, c.colour, c.fuel_type, c.gearbox].join(' ').toLowerCase()
        return words.every(w => hay.includes(w))
      })
    }
    if (postcode) {
      const pc = postcode.replace(/\s/g, '').toLowerCase().slice(0, 3)
      list = list.filter((c: any) => String(c.postcode || '').replace(/\s/g, '').toLowerCase().startsWith(pc))
    }
    if (sort === 'recent') list.sort((a: any, b: any) => new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime())
    if (sort === 'price-low') list.sort((a: any, b: any) => Number(a.price) - Number(b.price))
    if (sort === 'price-high') list.sort((a: any, b: any) => Number(b.price) - Number(a.price))
    if (sort === 'mileage-low') list.sort((a: any, b: any) => Number(a.mileage) - Number(b.mileage))
    if (sort === 'distance') {
      const pc = postcode.replace(/\s/g, '').toLowerCase().slice(0, 3)
      list.sort((a: any, b: any) => {
        const am = pc && String(a.postcode || '').toLowerCase().includes(pc) ? 0 : 1
        const bm = pc && String(b.postcode || '').toLowerCase().includes(pc) ? 0 : 1
        return am - bm
      })
    }
    return list
  }, [cars, brand, model, yearFilter, trim, minYear, maxYear, minPrice, maxPrice, mileageBand, sort, postcode, distance, condition, sellerType, bodyType, colour, doors, seats, gearbox, fuel, engineSize, cylinders, batteryRange, mpg, tax, insurance, drivetrain, keyword])

  const sel = { padding: 10, borderRadius: 8, border: '1px solid #86efac', background: 'white', width: '100%' }
  const inp = { padding: 10, borderRadius: 8, border: '1px solid #86efac', width: '100%' }
  const label = { fontSize: 13, fontWeight: 'bold', color: '#166534', marginBottom: 4, display: 'block' }
  const clearAll = () => { setBrand(''); setModel(''); setYearFilter(''); setTrim(''); setMinYear(''); setMaxYear(''); setMinPrice(''); setMaxPrice(''); setMileageBand(''); setSort('recent'); setPostcode(''); setDistance(''); setCondition(''); setSellerType(''); setBodyType(''); setColour(''); setDoors(''); setSeats(''); setGearbox(''); setFuel(''); setEngineSize(''); setCylinders(''); setBatteryRange(''); setMpg(''); setTax(''); setInsurance(''); setDrivetrain(''); setKeyword('') }

  return (
    <main style={{ fontFamily: 'sans-serif', padding: 24, maxWidth: 1100, margin: '0 auto', background: '#f0fdf4', minHeight: '100vh' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap', marginBottom: 8 }}>
        <div>
          <h1 style={{ color: '#15803d', fontSize: 32, margin: 0 }}>CarFriendly — Car Buying, The Friendly Way</h1>
          <p style={{ margin: '6px 0 0' }}>No commission. £1/day max £60. Call FREE, Viewing £30.</p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-end' }}>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            {user ? (
              <>
                <span style={{ background: '#dcfce7', border: '1px solid #86efac', padding: '9px 14px', borderRadius: 20, fontWeight: 'bold', color: '#166534', whiteSpace: 'nowrap' }}>👋 Welcome, {firstName}</span>
                <button onClick={signOut} style={{ background: 'white', border: '1px solid #ccc', padding: '9px 14px', borderRadius: 8, cursor: 'pointer' }}>Sign Out</button>
              </>
            ) : (
              <Link href="/login" style={{ background: '#15803d', color: 'white', padding: '10px 18px', borderRadius: 8, textDecoration: 'none', fontWeight: 'bold', whiteSpace: 'nowrap' }}>Sign In</Link>
            )}
          </div>
          <Link href="/saved" style={{ background: 'white', border: '1px solid #86efac', padding: '9px 14px', borderRadius: 8, textDecoration: 'none', color: '#111', fontWeight: 'bold', whiteSpace: 'nowrap' }}>❤️ Saved Cars ({savedIds.length})</Link>
        </div>
      </div>

      <p style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <Link href="/add-car" style={{ background: '#15803d', color: 'white', padding: '10px 16px', borderRadius: 8, textDecoration: 'none', fontWeight: 'bold' }}>List Your Car Free</Link>
        <Link href="/garage" style={{ background: 'white', border: '1px solid #86efac', padding: '10px 16px', borderRadius: 8, textDecoration: 'none', color: '#111' }}>My Garage</Link>
        <Link href="/seller" style={{ background: 'white', border: '1px solid #86efac', padding: '10px 16px', borderRadius: 8, textDecoration: 'none', color: '#111' }}>Seller Dashboard</Link>
      </p>

      <div style={{ background: 'white', border: '1px solid #bbf7d0', padding: 16, borderRadius: 12, marginTop: 16 }}>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'end' }}>
          <div style={{ flex: '1 1 160px' }}><label style={label}>Make</label>
            <select value={brand} onChange={e => { setBrand(e.target.value); setModel('') }} style={sel}><option value="">All Makes</option>{brands.map((b: any) => <option key={b} value={b}>{b}</option>)}</select>
          </div>
          <div style={{ flex: '1 1 160px' }}><label style={label}>Model</label>
            <select value={model} onChange={e => setModel(e.target.value)} style={{ ...sel, background: !brand ? '#f0fdf4' : 'white', color: !brand ? '#777' : '#111' }} disabled={!brand}>
              <option value="">{!brand ? 'Choose a Make first' : 'All Models for ' + brand}</option>
              {models.map((m: any) => <option key={m} value={m}>{m}</option>)}
            </select>
          </div>
          <div style={{ flex: '1 1 120px' }}><label style={label}>Year</label>
            <select value={yearFilter} onChange={e => setYearFilter(e.target.value)} style={sel}><option value="">All Years</option>{years.map((y: any) => <option key={y} value={y}>{y}</option>)}</select>
          </div>
          <div style={{ flex: '1 1 160px' }}><label style={label}>Sort by</label>
            <select value={sort} onChange={e => setSort(e.target.value)} style={sel}>
              <option value="recent">Recently Added</option>
              <option value="distance">Distance from Postcode</option>
              <option value="price-high">Price: High to Low</option>
              <option value="price-low">Price: Low to High</option>
              <option value="mileage-low">Mileage: Lower to Higher</option>
            </select>
          </div>
          <button onClick={() => setShowFilters(!showFilters)} style={{ background: '#15803d', color: 'white', padding: '11px 18px', borderRadius: 8, border: 'none', fontWeight: 'bold', cursor: 'pointer' }}>{showFilters ? 'Hide Filters ▲' : 'More Options ▼ Filters'}</button>
          <button onClick={clearAll} style={{ background: 'white', border: '1px solid #ccc', padding: '11px 14px', borderRadius: 8, cursor: 'pointer' }}>Clear All</button>
        </div>

        {showFilters && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(180px,1fr))', gap: 12, marginTop: 16 }}>
            <div><label style={label}>Your Postcode (for distance)</label><input value={postcode} onChange={e => setPostcode(e.target.value)} placeholder="e.g. PR1 1AA" style={inp} /></div>
            <div><label style={label}>Distance from Postcode</label>
              <select value={distance} onChange={e => setDistance(e.target.value)} style={sel}><option value="">Any distance</option><option value="city">Within City</option><option value="10">Within 10 miles</option><option value="25">Within 25 miles</option><option value="50">Within 50 miles</option><option value="100">Within 100 miles</option><option value="national">National</option></select>
            </div>
            <div><label style={label}>Vehicle Condition</label>
              <select value={condition} onChange={e => setCondition(e.target.value)} style={sel}><option value="">New or Used</option><option value="New">New</option><option value="Used">Used</option></select>
            </div>
            <div><label style={label}>Seller Type</label>
              <select value={sellerType} onChange={e => setSellerType(e.target.value)} style={sel}><option value="">Private or Trader</option><option value="Private">Private</option><option value="Trader">Trader</option></select>
            </div>
            <div><label style={label}>Trim</label><input value={trim} onChange={e => setTrim(e.target.value)} placeholder="e.g. Titanium" style={inp} /></div>
            <div><label style={label}>Min Price £</label><input value={minPrice} onChange={e => setMinPrice(e.target.value)} type="number" placeholder="Min £" style={inp} /></div>
            <div><label style={label}>Max Price £</label><input value={maxPrice} onChange={e => setMaxPrice(e.target.value)} type="number" placeholder="Max £" style={inp} /></div>
            <div><label style={label}>Min Year</label><input value={minYear} onChange={e => setMinYear(e.target.value)} type="number" placeholder="e.g. 2018" style={inp} /></div>
            <div><label style={label}>Max Year</label><input value={maxYear} onChange={e => setMaxYear(e.target.value)} type="number" placeholder="e.g. 2024" style={inp} /></div>
            <div><label style={label}>Mileage Band</label>
              <select value={mileageBand} onChange={e => setMileageBand(e.target.value)} style={sel}><option value="">Any mileage</option><option value="new">New</option><option value="under10k">Under 10,000 miles</option><option value="10k-25k">10,000 - 25,000 miles</option><option value="25k-50k">25,000 - 50,000 miles</option><option value="50k-100k">50,000 - 100,000 miles</option><option value="over100k">More than 100,000 miles</option></select>
            </div>
            <div><label style={label}>Body Type</label>
              <select value={bodyType} onChange={e => setBodyType(e.target.value)} style={sel}><option value="">Any body</option><option value="SUV">SUV</option><option value="Truck">Truck</option><option value="Saloon">Saloon</option><option value="Coupe">Coupe</option><option value="Van">Van</option><option value="Transit">Transit</option><option value="Hatchback">Hatchback</option><option value="Convertible">Convertible</option><option value="Estate">Estate</option></select>
            </div>
            <div><label style={label}>Colour</label>
              <select value={colour} onChange={e => setColour(e.target.value)} style={sel}><option value="">Any colour</option><option value="Black">Black</option><option value="White">White</option><option value="Grey">Grey</option><option value="Silver">Silver</option><option value="Blue">Blue</option><option value="Red">Red</option><option value="Green">Green</option><option value="Yellow">Yellow</option><option value="Orange">Orange</option><option value="Brown">Brown</option></select>
            </div>
            <div><label style={label}>Doors</label>
              <select value={doors} onChange={e => setDoors(e.target.value)} style={sel}><option value="">Any doors</option><option value="2">2 doors</option><option value="3">3 doors</option><option value="4">4 doors</option><option value="5">5 doors</option></select>
            </div>
            <div><label style={label}>Seats</label>
              <select value={seats} onChange={e => setSeats(e.target.value)} style={sel}><option value="">Any seats</option><option value="2">2 seats</option><option value="4">4 seats</option><option value="5">5 seats</option><option value="7">7 seats</option><option value="8">8+ seats</option></select>
            </div>
            <div><label style={label}>Gearbox</label>
              <select value={gearbox} onChange={e => setGearbox(e.target.value)} style={sel}><option value="">Automatic / Manual</option><option value="Automatic">Automatic</option><option value="Manual">Manual</option></select>
            </div>
            <div><label style={label}>Fuel Type</label>
              <select value={fuel} onChange={e => setFuel(e.target.value)} style={sel}><option value="">Any fuel</option><option value="Petrol">Petrol</option><option value="Diesel">Diesel</option><option value="Hybrid">Hybrid (Petrol Hybrid / Diesel Hybrid)</option><option value="Plug-in Hybrid">Plug-in Hybrid (Plug-in Petrol / Plug-in Diesel)</option><option value="EV">EV / Electric</option></select>
            </div>
            <div><label style={label}>Engine Size</label>
              <select value={engineSize} onChange={e => setEngineSize(e.target.value)} style={sel}><option value="">Any engine</option><option value="1L-1.5L">1L - 1.5L</option><option value="1.5L-2L">1.5L - 2L</option><option value="2L-2.5L">2L - 2.5L</option><option value="2.5L-3.0L">2.5L - 3.0L</option><option value="3.0L-4.0L">3.0L - 4.0L</option><option value=">4.0L">&gt; 4.0L</option></select>
            </div>
            <div><label style={label}>Engine Cylinders</label>
              <select value={cylinders} onChange={e => setCylinders(e.target.value)} style={sel}><option value="">Any cylinders</option><option value="4">4 cylinder</option><option value="6">6 cylinder</option><option value="8">8 cylinder</option><option value="10">10 cylinder</option><option value="12">12 cylinder</option><option value=">12">&gt; 12 cylinder</option></select>
            </div>
            <div><label style={label}>Battery Range (EV)</label>
              <select value={batteryRange} onChange={e => setBatteryRange(e.target.value)} style={sel}><option value="">Any range</option><option value="under150">&lt; 150 miles</option><option value="150-250">150 - 250 miles</option><option value="250-350">250 - 350 miles</option><option value="350+">&gt; 350 miles</option></select>
            </div>
            <div><label style={label}>Fuel Consumption</label>
              <select value={mpg} onChange={e => setMpg(e.target.value)} style={sel}><option value="">Any mpg</option><option value="under30">&lt; 30 mpg</option><option value="30-40">30 - 40 mpg</option><option value="40-50">40 - 50 mpg</option><option value="50-60">50 - 60 mpg</option><option value="60+">&gt; 60 mpg</option></select>
            </div>
            <div><label style={label}>Tax Per Year</label>
              <select value={tax} onChange={e => setTax(e.target.value)} style={sel}><option value="">Any tax</option><option value="under50">&lt; £50</option><option value="50-100">£50 - £100</option><option value="100-200">£100 - £200</option><option value="200-400">£200 - £400</option><option value="400+">&gt; £400</option></select>
            </div>
            <div><label style={label}>Insurance Group</label>
              <select value={insurance} onChange={e => setInsurance(e.target.value)} style={sel}><option value="">Any group</option><option value="under10">&lt; 10 group</option><option value="10-20">10 - 20 group</option><option value="20-30">20 - 30 group</option><option value="30-40">30 - 40 group</option><option value="40-50">40 - 50 group</option></select>
            </div>
            <div><label style={label}>Drivetrain</label>
              <select value={drivetrain} onChange={e => setDrivetrain(e.target.value)} style={sel}><option value="">Any drivetrain</option><option value="FWD">FWD</option><option value="RWD">RWD</option><option value="AWD">AWD</option><option value="4WD">4WD</option></select>
            </div>
            <div><label style={label}>Keyword (e.g. Apple CarPlay, Sunroof)</label><input value={keyword} onChange={e => setKeyword(e.target.value)} placeholder="e.g. Apple CarPlay, sunroof" style={inp} /></div>
          </div>
        )}
      </div>

      <h2 style={{ marginTop: 24, color: '#166534' }}>Live Cars: {filtered.length} / {cars.length}</h2>
      {filtered.map((car: any) => {
        const isSaved = savedIds.includes(String(car.id))
        return (
          <div key={car.id} style={{ display: 'flex', gap: 16, border: '1px solid #bbf7d0', background: 'white', padding: 16, marginBottom: 12, borderRadius: 12, alignItems: 'center' }}>
            <Link href={`/car/${car.id}`} style={{ textDecoration: 'none', color: 'black', display: 'flex', gap: 16, flex: 1, alignItems: 'center' }}>
              {car.image_url ? <img src={car.image_url} alt={car.title} style={{ width: 140, height: 90, objectFit: 'cover', borderRadius: 8 }} /> : <div style={{ width: 140, height: 90, background: '#dcfce7', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30 }}>🚗</div>}
              <div><h3 style={{ margin: 0 }}>{car.title}</h3><p style={{ margin: '4px 0' }}>{car.year} • {car.mileage} miles • {car.postcode}</p><p style={{ margin: 0, fontWeight: 'bold', fontSize: 20, color: '#15803d' }}>£{car.price} — Offer £{car.offer_min}+ →</p>{car.body_type || car.colour || car.fuel_type ? <p style={{ margin: '4px 0 0', fontSize: 13, color: '#555' }}>{[car.body_type, car.colour, car.gearbox, car.fuel_type].filter(Boolean).join(' • ')}</p> : null}</div>
            </Link>
            <button onClick={(e) => toggleSave(e, String(car.id))} style={{ background: isSaved ? '#15803d' : 'white', color: isSaved ? 'white' : '#111', border: '1px solid #86efac', padding: '10px 14px', borderRadius: 8, cursor: 'pointer', fontWeight: 'bold', whiteSpace: 'nowrap', flexShrink: 0 }}>
              {isSaved ? '❤️ Saved' : '♡ Save'}
            </button>
          </div>
        )
      })}
      {filtered.length === 0 && <p>No cars match those filters. Try Clear All.</p>}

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