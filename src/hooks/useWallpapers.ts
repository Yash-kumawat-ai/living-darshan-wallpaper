import { useCallback, useEffect, useState } from "react"
import { supabase, isSupabaseConfigured } from "@/lib/supabase"
import { SAMPLE_WALLPAPERS } from "@/data/sample-wallpapers"
import type { Wallpaper } from "@/types"

interface UseWallpapersResult {
  wallpapers: Wallpaper[]
  loading: boolean
  error: string | null
  /** Whether data is coming from local samples (no Supabase connection). */
  usingSampleData: boolean
  refetch: () => void
}

export function useWallpapers(): UseWallpapersResult {
  const [wallpapers, setWallpapers] = useState<Wallpaper[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [usingSampleData, setUsingSampleData] = useState(false)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)

    if (!isSupabaseConfigured || !supabase) {
      setWallpapers(SAMPLE_WALLPAPERS)
      setUsingSampleData(true)
      setLoading(false)
      return
    }

    const { data, error: fetchError } = await supabase
      .from("wallpapers")
      .select("*")
      .order("is_featured", { ascending: false })
      .order("created_at", { ascending: false })

    if (fetchError) {
      // Fall back to samples so the experience never looks broken.
      setError(fetchError.message)
      setWallpapers(SAMPLE_WALLPAPERS)
      setUsingSampleData(true)
    } else {
      setWallpapers((data as Wallpaper[]) ?? [])
      setUsingSampleData(false)
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    load()
  }, [load])

  return { wallpapers, loading, error, usingSampleData, refetch: load }
}
