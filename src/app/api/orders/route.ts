import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { createServiceSupabase } from '@/lib/supabase'

const OrderSchema = z.object({
  email: z.string().email(),
  part_type: z.string().min(1),
  notes: z.string().optional().nullable(),
  price_cents: z.number().int().nonnegative(),
})

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const parsed = OrderSchema.parse(body)
    const supabase = createServiceSupabase()
    const { data, error } = await supabase
      .from('orders')
      .insert({
        email: parsed.email,
        part_type: parsed.part_type,
        notes: parsed.notes ?? null,
        price_cents: parsed.price_cents,
        status: 'created',
        paid: false,
      })
      .select()
      .single()
    if (error) throw error
    return NextResponse.json({ order: data })
  } catch (err: any) {
    return NextResponse.json({ error: err.message ?? 'Invalid request' }, { status: 400 })
  }
}

