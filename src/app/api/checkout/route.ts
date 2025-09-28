import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { ENV } from '@/lib/env'

export async function POST(req: NextRequest) {
  try {
    const contentType = req.headers.get('content-type') || ''
    let body: any = {}
    if (contentType.includes('application/json')) {
      body = await req.json()
    } else if (contentType.includes('application/x-www-form-urlencoded')) {
      const form = await req.formData()
      body = Object.fromEntries(form.entries())
    }

    const orderId = body.orderId
    const price_cents = Number(body.price_cents)
    const email = body.email
    if (!orderId || !price_cents) {
      return NextResponse.json({ error: 'Missing orderId or price_cents' }, { status: 400 })
    }

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      client_reference_id: orderId,
      customer_email: email,
      line_items: [
        {
          price_data: {
            currency: 'eur',
            product_data: { name: 'Metron3D Bestellung' },
            unit_amount: price_cents,
          },
          quantity: 1,
        },
      ],
      success_url: `${ENV.APP_URL}/orders/${orderId}?checkout=success`,
      cancel_url: `${ENV.APP_URL}/orders/${orderId}?checkout=cancelled`,
    })

    return NextResponse.json({ id: session.id, url: session.url })
  } catch (err: any) {
    return NextResponse.json({ error: err.message ?? 'Checkout error' }, { status: 400 })
  }
}

