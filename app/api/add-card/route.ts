import Stripe from 'stripe'
import { NextResponse } from 'next/server'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const origin = new URL(req.url).origin
    const carTitle = String(body.carTitle || 'Car').slice(0, 80)
    const trialEnd = Math.floor(new Date('2027-01-15T00:00:00Z').getTime() / 1000)
    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      line_items: [{
        quantity: 1,
        price_data: {
          currency: 'gbp',
          unit_amount: 100,
          recurring: { interval: 'day' },
          product_data: {
            name: 'CarFriendly listing fee - ' + carTitle,
            description: '£1 per day from 15 January 2027. Max £60 for a year. Stops when sold or paused.'
          }
        }
      }],
      subscription_data: {
        trial_end: trialEnd,
        metadata: { listing_id: String(body.listingId || '') }
      },
      metadata: { listing_id: String(body.listingId || '') },
      success_url: origin + '/seller?card=1&session_id={CHECKOUT_SESSION_ID}',
      cancel_url: origin + '/seller?card_cancelled=1',
    })
    return NextResponse.json({ url: session.url })
  } catch (e: any) {
    console.log('ADD CARD ERROR:', e.message)
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}