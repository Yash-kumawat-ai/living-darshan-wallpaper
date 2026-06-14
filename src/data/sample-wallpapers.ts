import type { Wallpaper } from "@/types"

/**
 * Local sample wallpapers used when Supabase is not yet configured, so the
 * preview renders a full, premium darshan experience out of the box.
 * Assets live in /public/wallpapers/<slug>/.
 */
export const SAMPLE_WALLPAPERS: Wallpaper[] = [
  {
    id: "sample-hanuman",
    name: "Sankat Mochan Hanuman",
    name_hindi: "संकट मोचन हनुमान",
    deity: "hanuman",
    deity_png_url: "/wallpapers/hanuman/deity.png",
    aura_png_url: "/wallpapers/shared/aura.png",
    background_url: "/wallpapers/hanuman/background.png",
    thumbnail_url: "/wallpapers/hanuman/deity.png",
    tier_required: "free",
    is_featured: true,
    downloads: 12840,
    created_at: "2026-06-10T08:00:00.000Z",
  },
  {
    id: "sample-krishna",
    name: "Bansidhar Krishna",
    name_hindi: "बंसीधर कृष्ण",
    deity: "krishna",
    deity_png_url: "/wallpapers/krishna/deity.png",
    aura_png_url: "/wallpapers/shared/aura.png",
    background_url: "/wallpapers/krishna/background.png",
    thumbnail_url: "/wallpapers/krishna/deity.png",
    tier_required: "devotee",
    is_featured: true,
    downloads: 9210,
    created_at: "2026-06-09T08:00:00.000Z",
  },
  {
    id: "sample-shiva",
    name: "Mahadev Shiva",
    name_hindi: "महादेव शिव",
    deity: "shiva",
    deity_png_url: "/wallpapers/shiva/deity.png",
    aura_png_url: "/wallpapers/shared/aura.png",
    background_url: "/wallpapers/shiva/background.png",
    thumbnail_url: "/wallpapers/shiva/deity.png",
    tier_required: "free",
    is_featured: false,
    downloads: 6730,
    created_at: "2026-06-08T08:00:00.000Z",
  },
  {
    id: "sample-ganesh",
    name: "Vighnaharta Ganesh",
    name_hindi: "विघ्नहर्ता गणेश",
    deity: "ganesh",
    deity_png_url: "/wallpapers/ganesh/deity.png",
    aura_png_url: "/wallpapers/shared/aura.png",
    background_url: "/wallpapers/ganesh/background.png",
    thumbnail_url: "/wallpapers/ganesh/deity.png",
    tier_required: "mahabhakt",
    is_featured: true,
    downloads: 4180,
    created_at: "2026-06-07T08:00:00.000Z",
  },
]
