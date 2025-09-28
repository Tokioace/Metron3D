import { createClient } from '@supabase/supabase-js'
import { ENV } from './env'

export function createBrowserSupabase() {
  return createClient(ENV.SUPABASE_URL, ENV.SUPABASE_ANON_KEY)
}

export function createServiceSupabase() {
  return createClient(ENV.SUPABASE_URL, ENV.SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false },
  })
}

