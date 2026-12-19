'use client'
import { useState } from 'react'
import { supabase } from '../../lib/supabase'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [mode, setMode] = useState<'login' | 'signup'>('signup')
  const [msg, setMsg] = useState('')
  const router = useRouter()

  async function handleSubmit(e: any) {
    e.preventDefault()
    setMsg('Working...')
    if (mode === 'signup') {
      const { error } = await supabase.auth.signUp({ email, password })
      if (error) setMsg('Error: ' + error.message)
      else { setMsg('Account created! You can now log in.'); setMode('login') }
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) setMsg('Error: ' + error.message)
      else { router.push('/'); router.refresh() }
    }
  }

  return (
    <main style={{ fontFamily: 'sans-serif', padding: 24, maxWidth: 1100, margin: '0 auto', background: '#f0fdf4', minHeight: '100vh' }}>
      <div style={{ maxWidth: 500, margin: '0 auto', background: 'white', border: '1px solid #bbf7d0', padding: 24, borderRadius: 12 }}>
        <h1 style={{ color: '#15803d', marginTop: 0 }}>{mode === 'signup' ? 'Create Your CarFriendly Account' : 'Log In to CarFriendly'}</h1>
        <p>Account required to browse cars. No account = listings stay locked. This is how we keep tyrekickers out.</p>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" required style={{ padding: 12, fontSize: 16, borderRadius: 8, border: '1px solid #86efac' }} />
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password (6+ characters)" required style={{ padding: 12, fontSize: 16, borderRadius: 8, border: '1px solid #86efac' }} />
          <button type="submit" style={{ padding: 14, fontSize: 18, background: '#15803d', color: 'white', border: 'none', borderRadius: 8, fontWeight: 'bold', cursor: 'pointer' }}>{mode === 'signup' ? 'Create Account Free' : 'Log In'}</button>
        </form>
        <p style={{ color: '#15803d', cursor: 'pointer', fontWeight: 'bold' }} onClick={() => setMode(mode === 'signup' ? 'login' : 'signup')}>
          {mode === 'signup' ? 'Already have an account? Log in →' : 'No account? Create one free →'}
        </p>
        {msg && <p style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', padding: 12, borderRadius: 8 }}>{msg}</p>}
        <p><Link href="/">← Back to home</Link></p>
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