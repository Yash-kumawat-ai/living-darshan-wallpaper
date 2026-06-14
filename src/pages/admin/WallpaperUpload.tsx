import { useMemo, useState } from "react"
import { Link } from "react-router-dom"
import { ArrowLeft } from "lucide-react"
import { toast } from "sonner"
import { supabase, isSupabaseConfigured, WALLPAPER_BUCKET } from "@/lib/supabase"
import { ImageDropzone } from "@/components/wallpaper/ImageDropzone"
import type { DeityType, WallpaperTier } from "@/types"
import { cn } from "@/lib/utils"

type AssetKey = "deity" | "aura" | "background" | "thumbnail"

const ASSETS: { key: AssetKey; file: string; label: string; hint: string }[] = [
  { key: "deity", file: "deity.png", label: "Deity PNG", hint: "Transparent background — the subject" },
  { key: "aura", file: "aura.png", label: "Aura PNG", hint: "Glow effect, transparent" },
  { key: "background", file: "background.jpg", label: "Background", hint: "Scene / gradient" },
  { key: "thumbnail", file: "thumbnail.jpg", label: "Thumbnail", hint: "Preview card image" },
]

const DEITIES: DeityType[] = ["hanuman", "krishna", "shiva", "durga", "ganesh", "other"]
const TIERS: WallpaperTier[] = ["free", "devotee", "mahabhakt"]

export function WallpaperUpload() {
  const wallpaperId = useMemo(() => crypto.randomUUID(), [])

  const [name, setName] = useState("")
  const [nameHindi, setNameHindi] = useState("")
  const [deity, setDeity] = useState<DeityType>("hanuman")
  const [tier, setTier] = useState<WallpaperTier>("free")
  const [isFeatured, setIsFeatured] = useState(false)

  const [urls, setUrls] = useState<Record<AssetKey, string>>({
    deity: "",
    aura: "",
    background: "",
    thumbnail: "",
  })
  const [uploadingKey, setUploadingKey] = useState<AssetKey | null>(null)
  const [submitting, setSubmitting] = useState(false)

  async function handleUpload(key: AssetKey, fileName: string, file: File) {
    setUploadingKey(key)
    try {
      if (isSupabaseConfigured && supabase) {
        const path = `${wallpaperId}/${fileName}`
        const { error } = await supabase.storage
          .from(WALLPAPER_BUCKET)
          .upload(path, file, { upsert: true, contentType: file.type })
        if (error) throw error
        const { data } = supabase.storage.from(WALLPAPER_BUCKET).getPublicUrl(path)
        setUrls((prev) => ({ ...prev, [key]: data.publicUrl }))
      } else {
        // No Supabase yet — keep a local object URL so the flow is demonstrable.
        setUrls((prev) => ({ ...prev, [key]: URL.createObjectURL(file) }))
      }
    } catch (err) {
      console.error("[v0] upload error:", err)
      toast.error("अपलोड विफल — कृपया पुनः प्रयास करें")
    } finally {
      setUploadingKey(null)
    }
  }

  const allFilled =
    name.trim() &&
    nameHindi.trim() &&
    urls.deity &&
    urls.aura &&
    urls.background &&
    urls.thumbnail

  async function handleSubmit() {
    if (!allFilled) {
      toast.error("कृपया सभी फ़ील्ड और चित्र भरें")
      return
    }
    setSubmitting(true)
    try {
      if (isSupabaseConfigured && supabase) {
        const { error } = await supabase.from("wallpapers").insert({
          id: wallpaperId,
          name,
          name_hindi: nameHindi,
          deity,
          deity_png_url: urls.deity,
          aura_png_url: urls.aura,
          background_url: urls.background,
          thumbnail_url: urls.thumbnail,
          tier_required: tier,
          is_featured: isFeatured,
        })
        if (error) throw error
      }

      toast.success("जीवंत दर्शन published! ✨")
      // Reset form
      setName("")
      setNameHindi("")
      setDeity("hanuman")
      setTier("free")
      setIsFeatured(false)
      setUrls({ deity: "", aura: "", background: "", thumbnail: "" })
    } catch (err) {
      console.error("[v0] publish error:", err)
      toast.error("प्रकाशन विफल — कृपया पुनः प्रयास करें")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#1a0800] pb-28">
      <header className="flex items-center gap-3 px-5 pt-10 pb-5">
        <Link
          to="/wallpaper"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-[#2a1000] text-amber-200"
          aria-label="वापस"
        >
          <ArrowLeft size={18} />
        </Link>
        <div>
          <h1 className="font-serif text-2xl font-bold text-amber-200">Publish Darshan</h1>
          <p className="text-xs text-amber-200/40">जीवंत दर्शन वॉलपेपर अपलोड</p>
        </div>
      </header>

      <div className="space-y-6 px-5">
        {!isSupabaseConfigured && (
          <p className="rounded-xl border border-orange-900/40 bg-[#2a1000] px-4 py-3 text-xs text-amber-200/50">
            Supabase is not connected — uploads and publishing run in demo mode and will not
            persist. Connect Supabase to go live.
          </p>
        )}

        {/* Text fields */}
        <div className="space-y-4">
          <Field label="English Name">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Sankat Mochan Hanuman"
              className={inputClass}
            />
          </Field>
          <Field label="Hindi Name">
            <input
              value={nameHindi}
              onChange={(e) => setNameHindi(e.target.value)}
              placeholder="संकट मोचन हनुमान"
              className={cn(inputClass, "font-serif")}
            />
          </Field>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Deity Type">
              <select value={deity} onChange={(e) => setDeity(e.target.value as DeityType)} className={inputClass}>
                {DEITIES.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Tier Required">
              <select value={tier} onChange={(e) => setTier(e.target.value as WallpaperTier)} className={inputClass}>
                {TIERS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </Field>
          </div>

          {/* Featured toggle */}
          <button
            type="button"
            onClick={() => setIsFeatured((v) => !v)}
            className="flex w-full items-center justify-between rounded-xl border border-orange-900/40 bg-[#2a1000] px-4 py-3"
          >
            <span className="text-sm font-medium text-amber-200">Featured Darshan</span>
            <span
              className={cn(
                "relative h-6 w-11 rounded-full transition-colors",
                isFeatured ? "bg-[#f97316]" : "bg-orange-950",
              )}
            >
              <span
                className={cn(
                  "absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform",
                  isFeatured ? "translate-x-[22px]" : "translate-x-0.5",
                )}
              />
            </span>
          </button>
        </div>

        {/* Image upload zones */}
        <div className="grid grid-cols-2 gap-4">
          {ASSETS.map((asset) => (
            <ImageDropzone
              key={asset.key}
              label={asset.label}
              hint={asset.hint}
              uploading={uploadingKey === asset.key}
              uploaded={Boolean(urls[asset.key])}
              onSelect={(file) => handleUpload(asset.key, asset.file, file)}
            />
          ))}
        </div>

        {/* Submit */}
        <button
          onClick={handleSubmit}
          disabled={submitting || !allFilled}
          className="w-full rounded-full bg-[#f97316] py-4 text-base font-semibold text-white shadow-lg shadow-orange-900/50 transition-opacity disabled:opacity-40"
        >
          {submitting ? "Publishing…" : "Publish Wallpaper ✦"}
        </button>
      </div>
    </div>
  )
}

const inputClass =
  "w-full rounded-xl border border-orange-900/40 bg-[#2a1000] px-4 py-3 text-sm text-amber-100 placeholder:text-amber-200/25 outline-none focus:border-[#f97316]"

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-amber-200">{label}</span>
      {children}
    </label>
  )
}
