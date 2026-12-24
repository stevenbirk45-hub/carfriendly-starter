import Stripe from 'stripe'
import { NextResponse } from 'next/server'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const id = String(body.paymentIntentId || '')
    if (!id.startsWith('pi_')) return NextResponse.json({ error: 'No hold found for this booking' }, { status: 400 })
    if (body.action === 'release') {
      const pi = await stripe.paymentIntents.cancel(id, { cancellation_reason: 'requested_by_customer' })
      return NextResponse.json({ status: pi.status, holdStatus: 'released' })
    }
    if (body.action === 'take') {
      const pi = await stripe.paymentIntents.capture(id)
      return NextResponse.json({ status: pi.status, holdStatus: 'taken' })
    }
    return NextResponse.json({ error: 'Unknown action' }, { status: 400 })
  } catch (e: any) {
    console.log('HOLD ACTION ERROR:', e.message)
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}