'use client'
import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import Link from 'next/link'

export default function AddCar() {
  const [user, setUser] = useState<any>(null)
  const [reg, setReg] = useState('')
  const [condition, setCondition] = useState('Used')
  const [make, setMake] = useState('')
  const [model, setModel] = useState('')
  const [trim, setTrim] = useState('')
  const [year, setYear] = useState('')
  const [mileage, setMileage] = useState('')
  const [postcode, setPostcode] = useState('')
  const [sellerType, setSellerType] = useState('Private')
  const [price, setPrice] = useState('')
  const [offerMin, setOfferMin] = useState('')
  const [bodyType, setBodyType] = useState('')
  const [colour, setColour] = useState('')
  const [doors, setDoors] = useState('')
  const [seats, setSeats] = useState('')
  const [gearbox, setGearbox] = useState('')
  const [fuel, setFuel] = useState('Petrol')
  const [engineSize, setEngineSize] = useState('')
  const [cylinders, setCylinders] = useState('')
  const [batteryRange, setBatteryRange] = useState('')
  const [mpg, setMpg] = useState('')
  const [tax, setTax] = useState('')
  const [insurance, setInsurance] = useState('')
  const [drivetrain, setDrivetrain] = useState('')
  const [details, setDetails] = useState('')
  const [viewingFeeRequired, setViewingFeeRequired] = useState(true)
  const [photoFile, setPhotoFile] = useState<any>(null)
  const [photoPreview, setPhotoPreview] = useState('')
  const [msg, setMsg] = useState('')
  const [saving, setSaving] = useState(false)

  const isEV = fuel === 'EV'
  const isEngine = fuel !== 'EV' && fuel !== ''

  useEffect(() => {
    async function load() {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) { window.location.href = '/login'; return }
      setUser(session.user)
    }
    load()
  }, [])

  function onPhoto(e: any) {
    const f = e.target.files?.[0]
    if (!f) return
    setPhotoFile(f)
    const reader = new FileReader()
    reader.onload = () => setPhotoPreview(String(reader.result || ''))
    reader.readAsDataURL(f)
  }

  async function submit(e: any) {
    e.preventDefault()
    setMsg('')
    if (!make || !model || !year || !mileage || !postcode || !price || !offerMin) {
      setMsg('Please fill Make, Model, Year, Mileage, Postcode, Asking Price and Lowest Offer.')
      return
    }
    if (!user) { setMsg('Please sign in first.'); return }
    setSaving(true)
    try {
      let imageUrl = photoPreview || ''
      if (photoFile) {
        try {
          const fileName = Date.now() + '-' + photoFile.name.replace(/[^a-zA-Z0-9.-]/g, '')
          const { error: upErr } = await supabase.storage.from('car-photos').upload(fileName, photoFile)
          if (!upErr) {
            const { data: pub } = supabase.storage.from('car-photos').getPublicUrl(fileName)
            if (pub?.publicUrl) imageUrl = pub.publicUrl
          }
        } catch {}
      }
      const title = [make, model, trim].filter(Boolean).join(' ').trim()
      const { data, error } = await supabase.from('listings').insert([{
        seller_id: user.id,
        title,
        reg: reg || null,
        condition,
        make,
        model,
        trim: trim || null,
        year: Number(year),
        mileage: Number(mileage),
        postcode,
        seller_type: sellerType,
        price: Number(price),
        offer_min: Number(offerMin),
        body_type: bodyType || null,
        colour: colour || null,
        doors: doors || null,
        seats: seats || null,
        gearbox: gearbox || null,
        fuel_type: fuel,
        engine_size: isEngine ? (engineSize || null) : null,
        engine_cylinders: isEngine ? (cylinders || null) : null,
        battery_range: isEV ? (batteryRange || null) : null,
        fuel_consumption: isEngine ? (mpg || null) : null,
        tax_per_year: tax || null,
        insurance_group: insurance || null,
        drivetrain: drivetrain || null,
        details: details || null,
        description: details || null,
        viewing_fee_required: viewingFeeRequired,
        image_url: imageUrl || null,
        status: 'live'
      }]).select().single()
      if (error) { setMsg('Could not save: ' + error.message); setSaving(false); return }
      setMsg('Car listed! Redirecting...')
      window.location.href = '/car/' + data.id
    } catch (err: any) {
      setMsg('Could not save: ' + (err?.message || 'Unknown error'))
      setSaving(false)
    }
  }

  const sel = { padding: 10, borderRadius: 8, border: '1px solid #86efac', background: 'white', width: '100%' }
  const inp = { padding: 10, borderRadius: 8, border: '1px solid #86efac', width: '100%' }
  const label = { fontSize: 13, fontWeight: 'bold', color: '#166534', marginBottom: 4, display: 'block' }
  const box = { border: '1px solid #bbf7d0', background: 'white', padding: 16, borderRadius: 12, marginBottom: 16 }

  return (
    <main style={{ fontFamily: 'sans-serif', padding: 24, maxWidth: 1100, margin: '0 auto', background: '#f0fdf4', minHeight: '100vh' }}>
      <div style={{ maxWidth: 700, margin: '0 auto' }}>
        <p><Link href="/">← Back to cars</Link></p>
        <h1 style={{ color: '#15803d' }}>List Your Car Free</h1>
        <p>No commission. £1/day max £60 for a year. Call FREE, Viewing £30 refundable if you don’t like the car.</p>

        <div style={{ background: '#14532d', color: 'white', padding: '12px 16px', borderRadius: 12, marginBottom: 16, textAlign: 'center' }}>
          <b>🎄 Christmas & New Year Offer:</b> Pay no £1/day until 15 January 2027. List your car free until then.
        </div>

        <form onSubmit={submit}>
          <div style={box}>
            <h3 style={{ marginTop: 0, color: '#166534' }}>Photo</h3>
            <p style={{ marginTop: 0, color: '#555' }}>Upload from your computer / phone. Preview shows below.</p>
            <input type="file" accept="image/*" onChange={onPhoto} style={{ marginBottom: 12 }} />
            {photoPreview ? <img src={photoPreview} alt="Preview" style={{ width: '100%', maxWidth: 500, height: 280, objectFit: 'cover', borderRadius: 12, border: '1px solid #bbf7d0' }} /> : <div style={{ width: '100%', maxWidth: 500, height: 180, background: '#dcfce7', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 50 }}>🚗</div>}
          </div>

          <div style={box}>
            <h3 style={{ marginTop: 0, color: '#166534' }}>Basic Details</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div><label style={label}>Number Plate</label><input value={reg} onChange={e => setReg(e.target.value)} placeholder="e.g. AB12 CDE" style={inp} /></div>
              <div><label style={label}>Condition</label><select value={condition} onChange={e => setCondition(e.target.value)} style={sel}><option value="Used">Used</option><option value="New">New</option></select></div>
              <div><label style={label}>Make *</label><input value={make} onChange={e => setMake(e.target.value)} placeholder="e.g. Audi" style={inp} /></div>
              <div><label style={label}>Model *</label><input value={model} onChange={e => setModel(e.target.value)} placeholder="e.g. A3" style={inp} /></div>
              <div><label style={label}>Trim</label><input value={trim} onChange={e => setTrim(e.target.value)} placeholder="e.g. Sportback / Titanium" style={inp} /></div>
              <div><label style={label}>Year *</label><input value={year} onChange={e => setYear(e.target.value)} type="number" placeholder="e.g. 2019" style={inp} /></div>
              <div><label style={label}>Mileage *</label><input value={mileage} onChange={e => setMileage(e.target.value)} type="number" placeholder="e.g. 28000" style={inp} /></div>
              <div><label style={label}>Postcode *</label><input value={postcode} onChange={e => setPostcode(e.target.value)} placeholder="e.g. PR1 2AA" style={inp} /></div>
              <div><label style={label}>Seller Type</label><select value={sellerType} onChange={e => setSellerType(e.target.value)} style={sel}><option value="Private">Private</option><option value="Trader">Trader</option></select></div>
              <div><label style={label}>Asking Price £ *</label><input value={price} onChange={e => setPrice(e.target.value)} type="number" placeholder="e.g. 11500" style={inp} /></div>
              <div><label style={label}>Lowest Offer You Will Consider £ *</label><input value={offerMin} onChange={e => setOfferMin(e.target.value)} type="number" placeholder="e.g. 10500" style={inp} /></div>
            </div>
          </div>

          <div style={box}>
            <h3 style={{ marginTop: 0, color: '#166534' }}>Car Details</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div><label style={label}>Body Type</label><select value={bodyType} onChange={e => setBodyType(e.target.value)} style={sel}><option value="">Choose...</option><option value="SUV">SUV</option><option value="Truck">Truck</option><option value="Saloon">Saloon</option><option value="Coupe">Coupe</option><option value="Van">Van</option><option value="Transit">Transit</option><option value="Hatchback">Hatchback</option><option value="Convertible">Convertible</option><option value="Estate">Estate</option></select></div>
              <div><label style={label}>Colour</label><select value={colour} onChange={e => setColour(e.target.value)} style={sel}><option value="">Choose...</option><option value="Black">Black</option><option value="White">White</option><option value="Grey">Grey</option><option value="Silver">Silver</option><option value="Blue">Blue</option><option value="Red">Red</option><option value="Green">Green</option><option value="Yellow">Yellow</option><option value="Orange">Orange</option><option value="Brown">Brown</option></select></div>
              <div><label style={label}>Doors</label><select value={doors} onChange={e => setDoors(e.target.value)} style={sel}><option value="">Choose...</option><option value="2">2 doors</option><option value="3">3 doors</option><option value="4">4 doors</option><option value="5">5 doors</option></select></div>
              <div><label style={label}>Seats</label><select value={seats} onChange={e => setSeats(e.target.value)} style={sel}><option value="">Choose...</option><option value="2">2 seats</option><option value="4">4 seats</option><option value="5">5 seats</option><option value="7">7 seats</option><option value="8">8+ seats</option></select></div>
              <div><label style={label}>Gearbox</label><select value={gearbox} onChange={e => setGearbox(e.target.value)} style={sel}><option value="">Choose...</option><option value="Automatic">Automatic</option><option value="Manual">Manual</option></select></div>
              <div><label style={label}>Fuel Type</label><select value={fuel} onChange={e => setFuel(e.target.value)} style={sel}><option value="Petrol">Petrol</option><option value="Diesel">Diesel</option><option value="Hybrid">Hybrid</option><option value="Plug-in Hybrid">Plug-in Hybrid</option><option value="EV">EV / Electric</option></select></div>
              {isEngine && <div><label style={label}>Engine Size</label><select value={engineSize} onChange={e => setEngineSize(e.target.value)} style={sel}><option value="">Choose...</option><option value="1L-1.5L">1L - 1.5L</option><option value="1.5L-2L">1.5L - 2L</option><option value="2L-2.5L">2L - 2.5L</option><option value="2.5L-3.0L">2.5L - 3.0L</option><option value="3.0L-4.0L">3.0L - 4.0L</option><option value=">4.0L">&gt; 4.0L</option></select></div>}
              {isEngine && <div><label style={label}>Engine Cylinders</label><select value={cylinders} onChange={e => setCylinders(e.target.value)} style={sel}><option value="">Choose...</option><option value="4">4 cylinder</option><option value="6">6 cylinder</option><option value="8">8 cylinder</option><option value="10">10 cylinder</option><option value="12">12 cylinder</option><option value=">12">&gt; 12 cylinder</option></select></div>}
              {isEV && <div><label style={label}>Battery Range (EV only)</label><select value={batteryRange} onChange={e => setBatteryRange(e.target.value)} style={sel}><option value="">Choose...</option><option value="<150 miles">&lt; 150 miles</option><option value="150 - 250 miles">150 - 250 miles</option><option value="250 - 350 miles">250 - 350 miles</option><option value=">350 miles">&gt; 350 miles</option></select></div>}
              {isEngine && <div><label style={label}>Fuel Consumption</label><select value={mpg} onChange={e => setMpg(e.target.value)} style={sel}><option value="">Choose...</option><option value="<30 mpg">&lt; 30 mpg</option><option value="30 - 40 mpg">30 - 40 mpg</option><option value="40 - 50 mpg">40 - 50 mpg</option><option value="50 - 60 mpg">50 - 60 mpg</option><option value=">60 mpg">&gt; 60 mpg</option></select></div>}
              <div><label style={label}>Tax Per Year</label><select value={tax} onChange={e => setTax(e.target.value)} style={sel}><option value="">Choose...</option><option value="<£50">&lt; £50</option><option value="£50 - £100">£50 - £100</option><option value="£100 - £200">£100 - £200</option><option value="£200 - £400">£200 - £400</option><option value=">£400">&gt; £400</option></select></div>
              <div><label style={label}>Insurance Group</label><select value={insurance} onChange={e => setInsurance(e.target.value)} style={sel}><option value="">Choose...</option><option value="<10">&lt; 10</option><option value="10 - 20">10 - 20</option><option value="20 - 30">20 - 30</option><option value="30 - 40">30 - 40</option><option value="40 - 50">40 - 50</option></select></div>
              <div><label style={label}>Drivetrain</label><select value={drivetrain} onChange={e => setDrivetrain(e.target.value)} style={sel}><option value="">Choose...</option><option value="FWD">FWD</option><option value="RWD">RWD</option><option value="AWD">AWD</option><option value="4WD">4WD</option></select></div>
            </div>
            <div style={{ marginTop: 12 }}><label style={label}>Details (e.g. service history, extras, condition)</label><textarea value={details} onChange={e => setDetails(e.target.value)} placeholder="e.g. Full service history, Apple CarPlay, sunroof..." style={{ ...inp, height: 100 }} /></div>
          </div>

          <div style={box}>
            <h3 style={{ marginTop: 0, color: '#166534' }}>Viewing Fee — You Decide</h3>
            <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start', cursor: 'pointer' }}>
              <input type="checkbox" checked={viewingFeeRequired} onChange={e => setViewingFeeRequired(e.target.checked)} style={{ marginTop: 4, width: 18, height: 18 }} />
              <span><b>Charge buyer £30 for a Viewing?</b><br />Ticked = buyer pays £30, refundable if they don’t like the car. Unticked = Viewing is FREE, buyer pays nothing to come and see it. Call is always FREE.</span>
            </label>
            <p style={{ margin: '12px 0 0', color: '#555', fontSize: 13 }}>Tip: charging £30 stops time-wasters. Making it free gets more viewings.</p>
          </div>

          <div style={{ border: '1px solid #bbf7d0', background: '#f0fdf4', padding: 16, borderRadius: 12, marginBottom: 16 }}>
            <h3 style={{ marginTop: 0, color: '#166534' }}>Fees — No Hidden Fees</h3>
            <p style={{ margin: '6px 0' }}>• Listing: <b>£1/day, max £60 for a year</b>. Clock stops on Pause / Sold.</p>
            <p style={{ margin: '6px 0' }}>• <b>🎄 Christmas Offer:</b> Pay no £1/day until 15 January 2027.</p>
            <p style={{ margin: '6px 0' }}>• Call: <b>FREE</b>. Viewing: <b>{viewingFeeRequired ? '£30 refundable if buyer doesn’t like the car' : 'FREE — you chose free viewing'}</b>.</p>
            <p style={{ margin: '6px 0' }}>• Commission: <b>£0 ever</b>.</p>
          </div>

          {msg && <p style={{ fontWeight: 'bold', color: msg.includes('Could') ? 'red' : '#166534' }}>{msg}</p>}
          <button type="submit" disabled={saving} style={{ background: saving ? '#ccc' : '#15803d', color: 'white', padding: '14px 22px', borderRadius: 8, border: 'none', fontWeight: 'bold', cursor: 'pointer', width: '100%', fontSize: 16 }}>{saving ? 'Saving...' : 'List My Car →'}</button>
        </form>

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