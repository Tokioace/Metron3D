import { NextRequest, NextResponse } from 'next/server'
import { createServiceSupabase } from '@/lib/supabase'
import { ENV } from '@/lib/env'

export async function POST(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const orderId = params.id
    if (!orderId) return NextResponse.json({ error: 'Missing order id' }, { status: 400 })
    const supabase = createServiceSupabase()
    const objectKey = `${orderId}/${crypto.randomUUID()}`
    const { data, error } = await supabase.storage
      .from(ENV.SUPABASE_PHOTOS_BUCKET)
      .createSignedUploadUrl(objectKey)
    if (error) throw error

    return NextResponse.json({ uploadUrl: data.signedUrl, objectKey })
  } catch (err: any) {
    return NextResponse.json({ error: err.message ?? 'Failed to create upload URL' }, { status: 400 })
  }
}

