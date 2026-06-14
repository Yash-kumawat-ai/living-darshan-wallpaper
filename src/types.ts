export type WallpaperTier = "free" | "devotee" | "mahabhakt"

export type DeityType = "hanuman" | "krishna" | "shiva" | "durga" | "ganesh" | "other"

export interface Wallpaper {
  id: string
  name: string
  name_hindi: string
  deity: string
  deity_png_url: string
  aura_png_url: string
  background_url: string
  thumbnail_url: string
  tier_required: WallpaperTier
  is_featured: boolean
  downloads: number
  created_at: string
}
