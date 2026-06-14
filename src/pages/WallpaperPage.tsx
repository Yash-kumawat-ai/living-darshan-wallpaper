import { useMemo, useState } from "react"
import { Sparkles } from "lucide-react"
import { useWallpapers } from "@/hooks/useWallpapers"
import { useUser } from "@/lib/user-context"
import { WallpaperCard } from "@/components/wallpaper/WallpaperCard"
import { LivingWallpaperViewer } from "@/components/wallpaper/LivingWallpaperViewer"
import { cn } from "@/lib/utils"
import type { Wallpaper } from "@/types"

const DEITY_TABS: { label: string; value: string }[] = [
  { label: "All", value: "all" },
  { label: "हनुमान", value: "hanuman" },
  { label: "कृष्ण", value: "krishna" },
  { label: "शिव", value: "shiva" },
  { label: "दुर्गा", value: "durga" },
  { label: "गणेश", value: "ganesh" },
]

export function WallpaperPage() {
  const { wallpapers, loading, usingSampleData } = useWallpapers()
  const { tier } = useUser()
  const [activeTab, setActiveTab] = useState("all")
  const [active, setActive] = useState<Wallpaper | null>(null)

  const filtered = useMemo(() => {
    if (activeTab === "all") return wallpapers
    return wallpapers.filter((w) => w.deity === activeTab)
  }, [wallpapers, activeTab])

  const featured = useMemo(() => filtered.filter((w) => w.is_featured), [filtered])

  return (
    <div className="min-h-screen bg-[#1a0800] pb-28">
      {/* Header */}
      <header className="px-5 pt-10 pb-5">
        <h1 className="bg-gradient-to-b from-amber-200 to-[#f97316] bg-clip-text font-serif text-4xl font-bold text-transparent text-balance">
          जीवंत दर्शन
        </h1>
        <p className="mt-1 text-sm text-amber-200/50">
          Move your phone to experience divine depth
        </p>
        {usingSampleData && (
          <p className="mt-2 text-[11px] text-amber-200/30">
            Showing sample darshan — connect Supabase to load your catalog
          </p>
        )}
      </header>

      {/* Deity filter tabs */}
      <nav
        className="no-scrollbar flex gap-2 overflow-x-auto px-5 pb-2"
        aria-label="Filter by deity"
      >
        {DEITY_TABS.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setActiveTab(tab.value)}
            className={cn(
              "flex-shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
              activeTab === tab.value
                ? "bg-[#f97316] text-white"
                : "text-amber-200/50 hover:text-amber-200/80",
            )}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {loading ? (
        <LoadingState />
      ) : (
        <>
          {/* Featured */}
          {featured.length > 0 && (
            <section className="mt-4">
              <h2 className="flex items-center gap-2 px-5 font-serif text-lg text-amber-200">
              <Sparkles size={16} className="text-amber-300" />
              Featured Darshan
            </h2>
              <div className="no-scrollbar mt-3 flex gap-3 overflow-x-auto px-5 pb-2">
                {featured.map((w) => (
                  <WallpaperCard key={w.id} wallpaper={w} onPreview={setActive} featured />
                ))}
              </div>
            </section>
          )}

          {/* Grid */}
          <section className="mt-6">
            <h2 className="px-5 font-serif text-lg text-amber-200">All Wallpapers</h2>
            {filtered.length === 0 ? (
              <p className="px-5 py-12 text-center text-sm text-amber-200/40">
                इस देवता के लिए कोई वॉलपेपर नहीं मिला
              </p>
            ) : (
              <div className="mt-3 grid grid-cols-2 gap-3 px-3">
                {filtered.map((w) => (
                  <WallpaperCard key={w.id} wallpaper={w} onPreview={setActive} />
                ))}
              </div>
            )}
          </section>
        </>
      )}

      {/* Full-screen living viewer */}
      {active && (
        <LivingWallpaperViewer
          wallpaper={active}
          userTier={tier}
          onClose={() => setActive(null)}
        />
      )}
    </div>
  )
}

function LoadingState() {
  return (
    <div className="mt-3 grid grid-cols-2 gap-3 px-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="aspect-[9/16] animate-pulse rounded-2xl border border-orange-900/30 bg-[#2a1000]"
        />
      ))}
    </div>
  )
}
