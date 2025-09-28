import { NextRequest, NextResponse } from 'next/server'
import { createServiceSupabase } from '@/lib/supabase'
import { ENV } from '@/lib/env'

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  const orderId = params.id
  const { searchParams } = new URL(req.url)
  const name = searchParams.get('name')
  if (!name) return NextResponse.json({ error: 'Missing name' }, { status: 400 })

  const supabase = createServiceSupabase()
  const path = `${orderId}/${name}`
  const { data, error } = await supabase.storage.from(ENV.SUPABASE_DELIVERABLES_BUCKET).createSignedUrl(path, 60)
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.redirect(data.signedUrl)
}

