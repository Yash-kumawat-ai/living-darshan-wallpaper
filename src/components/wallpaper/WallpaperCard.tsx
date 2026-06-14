import { Sparkles, Star } from "lucide-react"
import type { Wallpaper } from "@/types"
import { cn } from "@/lib/utils"

interface Props {
  wallpaper: Wallpaper
  onPreview: (wallpaper: Wallpaper) => void
  featured?: boolean
}

export function WallpaperCard({ wallpaper, onPreview, featured = false }: Props) {
  const isPremium = wallpaper.tier_required !== "free"

  return (
    <button
      onClick={() => onPreview(wallpaper)}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-orange-900/30 bg-[#2a1000] text-left transition-transform duration-300 active:scale-[0.98]",
        featured ? "h-[280px] w-[180px] flex-shrink-0" : "w-full",
      )}
    >
      {/* Thumbnail */}
      <img
        src={wallpaper.thumbnail_url || "/placeholder.svg"}
        alt={`${wallpaper.name} darshan wallpaper`}
        className={cn(
          "w-full object-cover transition-transform duration-700 group-hover:scale-105",
          featured ? "h-full" : "aspect-[9/16]",
        )}
        loading="lazy"
      />

      {/* Bottom info overlay */}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-3 pt-8">
        <p className="font-serif text-sm font-bold leading-tight text-amber-200 text-balance">
          {wallpaper.name_hindi}
        </p>
        <p className="text-[11px] text-amber-200/40">
          {wallpaper.downloads.toLocaleString("en-IN")} downloads
        </p>
      </div>

      {/* Top left badge — Living */}
      <span className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-orange-500/90 px-2 py-0.5 text-xs font-medium text-white">
        <Sparkles size={11} />
        Living
      </span>

      {/* Top right badge — PRO */}
      {isPremium && (
        <span className="absolute right-2 top-2 flex items-center gap-0.5 rounded-full bg-yellow-500 px-2 py-0.5 text-xs font-bold text-black">
          <Star size={10} className="fill-black" />
          PRO
        </span>
      )}

      {/* Preview button */}
      <span className="absolute bottom-3 right-3 rounded-full bg-[#f97316] px-3 py-1.5 text-xs font-semibold text-white opacity-90 transition-opacity group-hover:opacity-100">
        Preview
      </span>
    </button>
  )
}
