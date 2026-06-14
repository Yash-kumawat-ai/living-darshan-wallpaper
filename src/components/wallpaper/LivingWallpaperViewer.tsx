import { useEffect, useState } from "react"
import { Download, Share2, Sparkles, X } from "lucide-react"
import { useParallax } from "@/hooks/useParallax"
import { useGyroPermission } from "@/hooks/useGyroPermission"
import { supabase, isSupabaseConfigured } from "@/lib/supabase"
import { toast } from "sonner"
import type { Wallpaper } from "@/types"

interface Props {
  wallpaper: Wallpaper
  userTier: string
  onClose: () => void
}

export function LivingWallpaperViewer({ wallpaper, userTier, onClose }: Props) {
  const { xOffset, yOffset } = useParallax()
  const { granted, needsPermission, requestPermission } = useGyroPermission()
  const [showHint, setShowHint] = useState(true)
  const [downloading, setDownloading] = useState(false)

  // Fade the tilt hint out after 4 seconds
  useEffect(() => {
    const t = setTimeout(() => setShowHint(false), 4000)
    return () => clearTimeout(t)
  }, [])

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [onClose])

  async function handleShare() {
    const shareData = {
      title: wallpaper.name,
      text: `${wallpaper.name_hindi} — जीवंत दर्शन · Hari Kirtan`,
      url: window.location.href,
    }
    try {
      if (navigator.share) {
        await navigator.share(shareData)
      } else {
        await navigator.clipboard.writeText(shareData.url)
        toast.success("लिंक कॉपी हो गया")
      }
    } catch {
      /* user dismissed share sheet — ignore */
    }
  }

  async function handleDownload() {
    setDownloading(true)
    try {
      const canvas = document.createElement("canvas")
      canvas.width = 1080
      canvas.height = 1920
      const ctx = canvas.getContext("2d")
      if (!ctx) return

      const loadImg = (src: string): Promise<HTMLImageElement> =>
        new Promise((resolve, reject) => {
          const img = new Image()
          img.crossOrigin = "anonymous"
          img.onload = () => resolve(img)
          img.onerror = reject
          img.src = src
        })

      // Draw background
      const bg = await loadImg(wallpaper.background_url)
      ctx.drawImage(bg, 0, 0, 1080, 1920)

      // Draw aura (screen blend)
      try {
        ctx.globalCompositeOperation = "screen"
        const aura = await loadImg(wallpaper.aura_png_url)
        ctx.globalAlpha = 0.7
        ctx.drawImage(aura, 0, 0, 1080, 1920)
      } catch {
        /* aura optional */
      }

      // Draw deity on top
      ctx.globalCompositeOperation = "source-over"
      ctx.globalAlpha = 1
      const deity = await loadImg(wallpaper.deity_png_url)
      ctx.drawImage(deity, 0, 0, 1080, 1920)

      // Bottom gradient
      const grad = ctx.createLinearGradient(0, 1200, 0, 1920)
      grad.addColorStop(0, "transparent")
      grad.addColorStop(1, "rgba(0,0,0,0.8)")
      ctx.fillStyle = grad
      ctx.fillRect(0, 1200, 1080, 720)

      // Watermark for free users
      if (userTier === "free") {
        ctx.globalAlpha = 0.45
        ctx.fillStyle = "#f97316"
        ctx.font = "bold 28px serif"
        ctx.textAlign = "center"
        ctx.fillText("Hari Kirtan", 540, 1880)
        ctx.globalAlpha = 1
      }

      // Trigger download
      const link = document.createElement("a")
      link.download = `${wallpaper.name}-darshan.png`
      link.href = canvas.toDataURL("image/png", 0.95)
      link.click()

      // Update download count
      if (isSupabaseConfigured && supabase) {
        await supabase
          .from("wallpapers")
          .update({ downloads: wallpaper.downloads + 1 })
          .eq("id", wallpaper.id)
      }

      toast.success("दर्शन सहेजा गया")
    } catch (err) {
      console.error("[v0] download error:", err)
      toast.error("डाउनलोड विफल — कृपया पुनः प्रयास करें")
    } finally {
      setDownloading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-[#1a0800]">
      {/* Layer 1 — Background */}
      <img
        src={wallpaper.background_url || "/placeholder.svg"}
        alt=""
        aria-hidden
        style={{
          position: "absolute",
          inset: "-30px",
          width: "calc(100% + 60px)",
          height: "calc(100% + 60px)",
          objectFit: "cover",
          opacity: 0.85,
          filter: "blur(2px)",
          transform: `translateX(${xOffset * 0.15}px) translateY(${yOffset * 0.15}px)`,
          transition: "transform 0.1s ease-out",
          willChange: "transform",
        }}
      />

      {/* Layer 2 — Divine Glow (CSS only) */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: "-30px",
          background:
            "radial-gradient(ellipse 60% 50% at 50% 55%, rgba(255,180,80,0.35) 0%, rgba(255,120,30,0.15) 40%, transparent 70%)",
          filter: "blur(80px)",
          transform: `translateX(${xOffset * 0.5}px) translateY(${yOffset * 0.5}px)`,
          transition: "transform 0.15s ease-out",
          willChange: "transform",
        }}
      />

      {/* Layer 3 — Aura PNG */}
      <img
        src={wallpaper.aura_png_url || "/placeholder.svg"}
        alt=""
        aria-hidden
        style={{
          position: "absolute",
          inset: "-30px",
          width: "calc(100% + 60px)",
          height: "calc(100% + 60px)",
          objectFit: "contain",
          mixBlendMode: "screen",
          opacity: 0.7,
          transform: `translateX(${xOffset * 0.6}px) translateY(${yOffset * 0.6}px)`,
          transition: "transform 0.1s ease-out",
          willChange: "transform",
        }}
      />

      {/* Layer 4 — Deity PNG */}
      <img
        src={wallpaper.deity_png_url || "/placeholder.svg"}
        alt={wallpaper.name}
        style={{
          position: "absolute",
          inset: "-30px",
          width: "calc(100% + 60px)",
          height: "calc(100% + 60px)",
          objectFit: "cover",
          objectPosition: "center",
          transform: `translateX(${xOffset * 0.35}px) translateY(${yOffset * 0.35}px)`,
          transition: "transform 0.1s ease-out",
          willChange: "transform",
          zIndex: 10,
        }}
      />

      {/* Layer 5 — Bottom gradient (static) */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "40%",
          background: "linear-gradient(to bottom, transparent, #000)",
          zIndex: 11,
          pointerEvents: "none",
        }}
      />

      {/* Top bar */}
      <div className="absolute inset-x-0 top-0 z-20 flex items-start justify-between p-5">
        <p className="font-serif text-lg text-amber-200 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
          {wallpaper.name_hindi}
        </p>
        <button
          onClick={onClose}
          aria-label="दर्शन बंद करें"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-sm transition-colors hover:bg-black/50"
        >
          <X size={20} />
        </button>
      </div>

      {/* Tilt hint */}
      <div
        className="absolute inset-x-0 top-20 z-20 text-center transition-opacity duration-1000"
        style={{ opacity: showHint ? 1 : 0 }}
      >
        <p className="flex items-center justify-center gap-2 text-sm tracking-[0.2em] text-amber-200/70">
          <Sparkles size={14} className="text-amber-300" />
          {"फ़ोन हिलाएं — दर्शन अनुभव करें"}
          <Sparkles size={14} className="text-amber-300" />
        </p>
      </div>

      {/* Bottom bar */}
      <div className="absolute inset-x-0 bottom-0 z-20 flex items-end justify-between p-6">
        <div>
          <p className="font-serif text-xl font-semibold text-amber-200">{wallpaper.name_hindi}</p>
          <p className="text-sm text-amber-200/50">{wallpaper.name}</p>
          <p className="mt-1 text-xs text-amber-200/30">
            {wallpaper.downloads.toLocaleString("en-IN")} downloads
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleShare}
            aria-label="साझा करें"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-black/30 text-amber-100 backdrop-blur-sm transition-colors hover:bg-black/50"
          >
            <Share2 size={18} />
          </button>
          <button
            onClick={handleDownload}
            disabled={downloading}
            className="flex items-center gap-2 rounded-full bg-[#f97316] px-6 py-3 font-semibold text-white shadow-lg shadow-orange-900/50 transition-opacity disabled:opacity-60"
          >
            <Download size={18} />
            {downloading ? "सहेजा जा रहा…" : "Download"}
          </button>
        </div>
      </div>

      {/* iOS permission overlay */}
      {needsPermission && !granted && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/60">
          <button
            onClick={requestPermission}
            className="flex items-center gap-2 rounded-full bg-[#f97316] px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-orange-900/50"
          >
            <Sparkles size={20} />
            {"दर्शन अनुभव शुरू करें"}
          </button>
        </div>
      )}
    </div>
  )
}
