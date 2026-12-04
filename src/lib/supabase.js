import { createClient } from '@supabase/supabase-js'

const expectedSupabaseUrl = 'https://fsuhsdnvrjgulhjvsffr.supabase.co'
const supabaseUrl = (
  import.meta.env.VITE_SUPABASE_URL || expectedSupabaseUrl
).trim().replace(/\/+$/, '')
const supabasePublishableKey = (
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  ''
).trim()

const hasValidCredentials =
  supabaseUrl === expectedSupabaseUrl &&
  Boolean(supabasePublishableKey) &&
  !supabasePublishableKey.includes('your-supabase-')

export const isSupabaseConfigured = hasValidCredentials

export const supabase = hasValidCredentials
  ? createClient(supabaseUrl, supabasePublishableKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    })
  : null
