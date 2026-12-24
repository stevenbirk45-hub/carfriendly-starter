import { NextResponse } from 'next/server'
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string)

export async function POST(req: Request) {
  try {
    const { subscriptionId } = await req.json()
    if (!subscriptionId) return NextResponse.json({ ok: true, stopped: false })
    try {
      const sub = await stripe.subscriptions.cancel(subscriptionId)
      return NextResponse.json({ ok: true, stopped: true, status: sub.status })
    } catch (e: any) {
      if (e?.code === 'resource_missing') return NextResponse.json({ ok: true, stopped: true, status: 'already_gone' })
      throw e
    }
  } catch (e: any) {
    return NextResponse.json({ error: e.message || 'Could not stop billing' }, { status: 500 })
  }
}