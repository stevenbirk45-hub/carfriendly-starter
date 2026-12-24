import Stripe from 'stripe'
import { NextResponse } from 'next/server'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const origin = new URL(req.url).origin
    const carTitle = String(body.carTitle || 'Car').slice(0, 80)
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: [{
        quantity: 1,
        price_data: {
          currency: 'gbp',
          unit_amount: 3000,
          product_data: {
            name: 'CarFriendly viewing hold - ' + carTitle,
            description: '£30 hold only. Released if you turn up and do not like the car. Viewing within 7 days.'
          }
        }
      }],
      payment_intent_data: {
        capture_method: 'manual',
        metadata: { booking_id: String(body.bookingId || '') }
      },
      metadata: { booking_id: String(body.bookingId || '') },
            success_url: origin + '/bookings?hold=1&session_id={CHECKOUT_SESSION_ID}',
      cancel_url: origin + '/bookings?cancelled=1',
    })
    return NextResponse.json({ url: session.url })
  } catch (e: any) {
    console.log('VIEWING HOLD ERROR:', e.message)
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}