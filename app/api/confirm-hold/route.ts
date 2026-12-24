import Stripe from 'stripe'
import { NextResponse } from 'next/server'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const session = await stripe.checkout.sessions.retrieve(String(body.sessionId), {
      expand: ['payment_intent']
    })
    const pi: any = session.payment_intent
    if (!pi || pi.status !== 'requires_capture') {
      return NextResponse.json({ error: 'Hold not found. Status: ' + (pi ? pi.status : 'none') }, { status: 400 })
    }
    return NextResponse.json({
      bookingId: session.metadata?.booking_id || '',
      paymentIntentId: pi.id,
      sessionId: session.id
    })
  } catch (e: any) {
    console.log('CONFIRM HOLD ERROR:', e.message)
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}