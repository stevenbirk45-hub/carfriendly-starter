import Stripe from 'stripe'
import { NextResponse } from 'next/server'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const session = await stripe.checkout.sessions.retrieve(String(body.sessionId))
    if (!session.subscription || !session.customer) {
      return NextResponse.json({ error: 'No subscription found' }, { status: 400 })
    }
    return NextResponse.json({
      listingId: session.metadata?.listing_id || '',
      customerId: String(session.customer),
      subscriptionId: String(session.subscription)
    })
  } catch (e: any) {
    console.log('CONFIRM CARD ERROR:', e.message)
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}