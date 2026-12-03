'use client'
import { useState } from 'react'
import { supabase } from '../../lib/supabase'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function AddCar() {
  const router = useRouter()
  const [fuel, setFuel] = useState('')
  const [msg, setMsg] = useState('')
  const [saving, setSaving] = useState(false)
  const [photoFile, setPhotoFile] = useState<any>(null)
  const [photoPreview, setPhotoPreview] = useState('')

  function onPhotoChange(e: any) {
    const file = e.target.files?.[0]
    if (!file) return
    setPhotoFile(file)
    setPhotoPreview(URL.createObjectURL(file))
  }

  async function addCar(e: any) {
    e.preventDefault()
    setSaving(true)
    setMsg('')
    const f = new FormData(e.target)
    const make = String(f.get('make') || '').trim()
    const model = String(f.get('model') || '').trim()
    const trim = String(f.get('trim') || '').trim()
    const title = [make, model, trim].filter(Boolean).join(' ')
    const fuelType = String(f.get('fuel_type') || '')

    // 1. Upload photo from computer / phone if one was chosen
    let image_url = String(f.get('image_url') || '').trim() || null
    if (photoFile) {
      const fileName = Date.now() + '-' + photoFile.name.replace(/\s/g, '-')
      const { error: upErr } = await supabase.storage.from('car-photos').upload(fileName, photoFile)
      if (upErr) { setMsg('Photo upload failed: ' + upErr.message + ' — Did you create the car-photos bucket in Step 1?'); setSaving(false); return }
      const { data: pub } = supabase.storage.from('car-photos').getPublicUrl(fileName)
      image_url = pub.publicUrl
    }

    // 2. Save the car with that photo URL
    const { error } = await supabase.from('listings').insert([{
      title,
      make, model, trim,
      reg: f.get('reg'),
      condition: f.get('condition'),
      year: Number(f.get('year')),
      mileage: Number(f.get('mileage')),
      postcode: f.get('postcode'),
      seller_type: f.get('seller_type'),
      price: Number(f.get('price')),
      offer_min: Number(f.get('offer_min')),
      body_type: f.get('body_type'),
      colour: f.get('colour'),
      doors: f.get('doors'),
      seats: f.get('seats'),
      gearbox: f.get('gearbox'),
      fuel_type: fuelType,
      engine_size: fuelType !== 'EV' ? f.get('engine_size') : null,
      engine_cylinders: fuelType !== 'EV' ? f.get('engine_cylinders') : null,
      battery_range: fuelType === 'EV' ? f.get('battery_range') : null,
      fuel_consumption: fuelType !== 'EV' ? f.get('fuel_consumption') : null,
      tax_per_year: f.get('tax_per_year'),
      insurance_group: f.get('insurance_group'),
      drivetrain: f.get('drivetrain'),
      details: f.get('details'),
      description: f.get('details'),
      image_url,
      slot_fee_viewing: 30,
      slot_fee_call: 0,
    }])
    if (error) { setMsg('Could not save: ' + error.message); setSaving(false); return }
    router.push('/')
  }

  const inp = { padding: 12, fontSize: 16, borderRadius: 8, border: '1px solid #86efac', width: '100%' }
  const lab = { fontSize: 13, fontWeight: 'bold', color: '#166534', marginBottom: 4, display: 'block' }
  const isEV = fuel === 'EV'
  const isEngine = fuel !== '' && fuel !== 'EV'

  return (
    <main style={{ fontFamily: 'sans-serif', padding: 24, maxWidth: 1100, margin: '0 auto', background: '#f0fdf4', minHeight: '100vh' }}>
      <div style={{ maxWidth: 700, margin: '0 auto', background: 'white', border: '1px solid #bbf7d0', padding: 24, borderRadius: 12 }}>
        <h1 style={{ color: '#15803d', marginTop: 0 }}>Add Your Car — Free</h1>
        <p>Free to list. £1/day accrues, only billed when it sells or ends. Max £60.</p>
        <form onSubmit={addCar} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div><label style={lab}>Number Plate</label><input name="reg" placeholder="e.g. AB12 CDE" required style={inp} /></div>
          <div><label style={lab}>Condition</label><select name="condition" required style={inp}><option value="">New / Used</option><option value="New">New</option><option value="Used">Used</option></select></div>
          <div><label style={lab}>Make</label><input name="make" placeholder="e.g. Ford" required style={inp} /></div>
          <div><label style={lab}>Model</label><input name="model" placeholder="e.g. Focus" required style={inp} /></div>
          <div><label style={lab}>Trim</label><input name="trim" placeholder="e.g. Titanium" style={inp} /></div>
          <div><label style={lab}>Year</label><input name="year" type="number" placeholder="Year e.g. 2021" required style={inp} /></div>
          <div><label style={lab}>Mileage</label><input name="mileage" type="number" placeholder="Mileage" required style={inp} /></div>
          <div><label style={lab}>Postcode</label><input name="postcode" placeholder="Postcode e.g. PR1 1AA" required style={inp} /></div>
          <div><label style={lab}>Seller Type</label><select name="seller_type" required style={inp}><option value="">Private / Trader</option><option value="Private">Private</option><option value="Trader">Trader</option></select></div>
          <div><label style={lab}>Asking Price £</label><input name="price" type="number" placeholder="Asking price £" required style={inp} /></div>
          <div><label style={lab}>Lowest Offer You’ll Consider £</label><input name="offer_min" type="number" placeholder="Lowest offer you'll consider £ e.g. 20500" required style={inp} /></div>
          <div><label style={lab}>Body Type</label><select name="body_type" style={inp}><option value="">Select body type</option><option value="SUV">SUV</option><option value="Truck">Truck</option><option value="Saloon">Saloon</option><option value="Coupe">Coupe</option><option value="Van">Van</option><option value="Transit">Transit</option><option value="Hatchback">Hatchback</option><option value="Convertible">Convertible</option><option value="Estate">Estate</option></select></div>
          <div><label style={lab}>Colour</label><select name="colour" style={inp}><option value="">Select colour</option><option value="Black">Black</option><option value="White">White</option><option value="Grey">Grey</option><option value="Silver">Silver</option><option value="Blue">Blue</option><option value="Red">Red</option><option value="Green">Green</option><option value="Yellow">Yellow</option><option value="Orange">Orange</option><option value="Brown">Brown</option></select></div>
          <div><label style={lab}>Doors</label><select name="doors" style={inp}><option value="">Select doors</option><option value="2">2 doors</option><option value="3">3 doors</option><option value="4">4 doors</option><option value="5">5 doors</option></select></div>
          <div><label style={lab}>Seats</label><select name="seats" style={inp}><option value="">Select seats</option><option value="2">2 seats</option><option value="4">4 seats</option><option value="5">5 seats</option><option value="7">7 seats</option><option value="8+">8+ seats</option></select></div>
          <div><label style={lab}>Gearbox</label><select name="gearbox" style={inp}><option value="">Automatic / Manual</option><option value="Automatic">Automatic</option><option value="Manual">Manual</option></select></div>
          <div><label style={lab}>Fuel Type</label><select name="fuel_type" value={fuel} onChange={e => setFuel(e.target.value)} style={inp}><option value="">Select fuel type</option><option value="Petrol">Petrol</option><option value="Diesel">Diesel</option><option value="Hybrid">Hybrid (Petrol Hybrid / Diesel Hybrid)</option><option value="Plug-in Hybrid">Plug-in Hybrid</option><option value="EV">EV / Electric</option></select></div>
          {isEngine && <div style={{ background: '#dcfce7', padding: 12, borderRadius: 8 }}><label style={lab}>Engine Size (Engine cars only)</label><select name="engine_size" style={inp}><option value="">Select engine size</option><option value="1L-1.5L">1L - 1.5L</option><option value="1.5L-2L">1.5L - 2L</option><option value="2L-2.5L">2L - 2.5L</option><option value="2.5L-3.0L">2.5L - 3.0L</option><option value="3.0L-4.0L">3.0L - 4.0L</option><option value=">4.0L">&gt; 4.0L</option></select></div>}
          {isEngine && <div style={{ background: '#dcfce7', padding: 12, borderRadius: 8 }}><label style={lab}>Engine Cylinders (Engine cars only)</label><select name="engine_cylinders" style={inp}><option value="">Select cylinders</option><option value="4">4 cylinder</option><option value="6">6 cylinder</option><option value="8">8 cylinder</option><option value="10">10 cylinder</option><option value="12">12 cylinder</option><option value=">12">&gt; 12 cylinder</option></select></div>}
          {isEV && <div style={{ background: '#dcfce7', padding: 12, borderRadius: 8 }}><label style={lab}>Battery Range (EV cars only)</label><select name="battery_range" style={inp}><option value="">Select battery range</option><option value="<150 miles">&lt; 150 miles</option><option value="150-250 miles">150 - 250 miles</option><option value="250-350 miles">250 - 350 miles</option><option value=">350 miles">&gt; 350 miles</option></select></div>}
          {isEngine && <div style={{ background: '#dcfce7', padding: 12, borderRadius: 8 }}><label style={lab}>Fuel Consumption (Engine cars only)</label><select name="fuel_consumption" style={inp}><option value="">Select fuel consumption</option><option value="<30 mpg">&lt; 30 mpg</option><option value="30-40 mpg">30 - 40 mpg</option><option value="40-50 mpg">40 - 50 mpg</option><option value="50-60 mpg">50 - 60 mpg</option><option value=">60 mpg">&gt; 60 mpg</option></select></div>}
          <div><label style={lab}>Tax Per Year</label><select name="tax_per_year" style={inp}><option value="">Select tax per year</option><option value="<£50">&lt; £50</option><option value="£50-£100">£50 - £100</option><option value="£100-£200">£100 - £200</option><option value="£200-£400">£200 - £400</option><option value=">£400">&gt; £400</option></select></div>
          <div><label style={lab}>Insurance Group</label><select name="insurance_group" style={inp}><option value="">Select insurance group</option><option value="<10">&lt; 10 group</option><option value="10-20">10 - 20 group</option><option value="20-30">20 - 30 group</option><option value="30-40">30 - 40 group</option><option value="40-50">40 - 50 group</option></select></div>
          <div><label style={lab}>Drivetrain</label><select name="drivetrain" style={inp}><option value="">Select drivetrain</option><option value="FWD">FWD</option><option value="RWD">RWD</option><option value="AWD">AWD</option><option value="4WD">4WD</option></select></div>

          {/* PHOTO - Choose from computer / phone */}
          <div style={{ background: '#dcfce7', padding: 14, borderRadius: 8 }}>
            <label style={lab}>Photo — Choose from Computer / Phone</label>
            <input type="file" accept="image/*" onChange={onPhotoChange} style={{ padding: 10, background: 'white', borderRadius: 8, border: '1px solid #86efac', width: '100%' }} />
            {photoPreview && <img src={photoPreview} alt="Preview" style={{ width: '100%', maxHeight: 240, objectFit: 'cover', borderRadius: 8, marginTop: 10 }} />}
            <p style={{ fontSize: 12, color: '#555', margin: '8px 0 0' }}>Tap Choose File / Browse → pick a photo from your phone or computer. You’ll see a preview above before you save.</p>
            <label style={{ ...lab, marginTop: 12 }}>Or paste a Photo URL (optional)</label>
            <input name="image_url" placeholder="Photo URL - only if you already have a link" style={inp} />
          </div>

          <div><label style={lab}>Details</label><textarea name="details" placeholder="Details — e.g. Full service history, Apple CarPlay, sunroof, 2 keys, no faults..." rows={4} style={{ ...inp, resize: 'vertical' }} /></div>
          {msg && <p style={{ fontWeight: 'bold', color: '#b91c1c' }}>{msg}</p>}
          <button type="submit" disabled={saving} style={{ padding: 14, fontSize: 18, background: '#15803d', color: 'white', border: 'none', borderRadius: 8, cursor: 'pointer', fontWeight: 'bold' }}>{saving ? 'Uploading photo & Saving...' : 'List My Car Free'}</button>
        </form>
        <p style={{ marginBottom: 0 }}><Link href="/">← Back to cars</Link></p>
      </div>

      <footer style={{ marginTop: 40, padding: '24px 16px', background: '#14532d', borderRadius: 12, color: 'white', textAlign: 'center', maxWidth: 700, margin: '40px auto 0' }}>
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