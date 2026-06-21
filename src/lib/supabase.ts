import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
// Aceita tanto a "anon key" (legado) quanto a nova "publishable key".
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(url && key);

// Enquanto o Supabase não estiver configurado, `supabase` fica null e o site
// funciona normalmente usando conteúdo de fallback (sem quebrar).
export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(url as string, key as string)
  : null;
