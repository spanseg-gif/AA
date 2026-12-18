import { createClient } from '@supabase/supabase-js';

// These are public browser credentials. The OpenAI API key remains server-side in Supabase Secrets.
export const SUPABASE_URL = 'https://xistpaxjseojbbnhxrui.supabase.co';
export const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_iHaGDrrMmXHX0qh54rc1-A_6LFofkX6';

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
});
