import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { ENV } from '@/lib/env'
import { createServiceSupabase } from '@/lib/supabase'

export async function POST(req: NextRequest) {
  const body = await req.text()
  const sig = req.headers.get('stripe-signature')
  if (!sig) return NextResponse.json({ error: 'Missing signature' }, { status: 400 })

  let event
  try {
    event = stripe.webhooks.constructEvent(body, sig, ENV.STRIPE_WEBHOOK_SECRET)
  } catch (err: any) {
    return NextResponse.json({ error: `Webhook Error: ${err.message}` }, { status: 400 })
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as any
    const orderId = session.client_reference_id as string
    const supabase = createServiceSupabase()
    await supabase.from('orders').update({ paid: true, status: 'paid' }).eq('id', orderId)
  }

  return NextResponse.json({ received: true })
}

export const dynamic = 'force-dynamic'

