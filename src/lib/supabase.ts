import { createClient, type SupabaseClient } from "@supabase/supabase-js"

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

/**
 * `isSupabaseConfigured` lets the rest of the app gracefully fall back to
 * local sample data when no Supabase project is connected yet. Wire up the
 * VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY env vars to go live.
 */
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl as string, supabaseAnonKey as string)
  : null

export const WALLPAPER_BUCKET = "wallpapers"
