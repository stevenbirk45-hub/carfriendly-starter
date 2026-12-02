import { supabase } from '../../lib/supabase'
import { redirect } from 'next/navigation'
import Link from 'next/link'

export default function AddCar() {
  async function addCar(formData: FormData) {
    'use server'
    const title = formData.get('title') as string
    const price = Number(formData.get('price'))
    const mileage = Number(formData.get('mileage'))
    const year = Number(formData.get('year'))
    const postcode = formData.get('postcode') as string
    const offer_min = Number(formData.get('offer_min'))

    await supabase.from('listings').insert([{ title, price, mileage, year, postcode, offer_min, image_url: formData.get('image_url'), slot_fee_viewing: 30, slot_fee_call: 0 }])
    redirect('/')
  }

  return (
    <main style={{ fontFamily: 'sans-serif', padding: 24, maxWidth: 1100, margin: '0 auto', background: '#f0fdf4', minHeight: '100vh' }}>
      <div style={{ maxWidth: 600, margin: '0 auto', background: 'white', border: '1px solid #bbf7d0', padding: 24, borderRadius: 12 }}>
        <h1 style={{ color: '#15803d', marginTop: 0 }}>Add Your Car — Free</h1>
        <p>Free to list. £1/day accrues, only billed when it sells or ends. Max £60.</p>
        <form action={addCar} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <input name="title" placeholder="e.g. Focus Titanium" required style={{ padding: 12, fontSize: 16, borderRadius: 8, border: '1px solid #86efac' }} />
          <input name="price" type="number" placeholder="Asking price £" required style={{ padding: 12, fontSize: 16, borderRadius: 8, border: '1px solid #86efac' }} />
          <input name="mileage" type="number" placeholder="Mileage" required style={{ padding: 12, fontSize: 16, borderRadius: 8, border: '1px solid #86efac' }} />
          <input name="year" type="number" placeholder="Year e.g. 2021" required style={{ padding: 12, fontSize: 16, borderRadius: 8, border: '1px solid #86efac' }} />
          <input name="postcode" placeholder="Postcode e.g. PR1 1AA" required style={{ padding: 12, fontSize: 16, borderRadius: 8, border: '1px solid #86efac' }} />
          <input name="image_url" placeholder="Photo URL - paste Supabase photo link here" style={{ padding: 12, borderRadius: 8, border: '1px solid #86efac', width: '100%' }} />
          <input name="offer_min" type="number" placeholder="Lowest offer you'll consider £ e.g. 20500" required style={{ padding: 12, fontSize: 16, borderRadius: 8, border: '1px solid #86efac' }} />
          <button type="submit" style={{ padding: 14, fontSize: 18, background: '#15803d', color: 'white', border: 'none', borderRadius: 8, cursor: 'pointer', fontWeight: 'bold' }}>List My Car Free</button>
        </form>
        <p style={{ marginBottom: 0 }}><Link href="/">← Back to cars</Link></p>
      </div>

      <footer style={{ marginTop: 40, padding: '24px 16px', background: '#14532d', borderRadius: 12, color: 'white', textAlign: 'center', maxWidth: 600, margin: '40px auto 0' }}>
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