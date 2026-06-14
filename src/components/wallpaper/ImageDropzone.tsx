import { useRef, useState } from "react"
import { ImagePlus, Loader2, Check } from "lucide-react"
import { cn } from "@/lib/utils"

interface Props {
  label: string
  hint: string
  /** Called with the selected file. Should resolve once stored. */
  onSelect: (file: File) => Promise<void> | void
  uploading?: boolean
  uploaded?: boolean
}

export function ImageDropzone({ label, hint, onSelect, uploading, uploaded }: Props) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [dragOver, setDragOver] = useState(false)

  async function handleFile(file: File | undefined) {
    if (!file || !file.type.startsWith("image/")) return
    setPreview(URL.createObjectURL(file))
    await onSelect(file)
  }

  return (
    <div>
      <p className="mb-1.5 text-sm font-medium text-amber-200">{label}</p>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault()
          setDragOver(true)
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault()
          setDragOver(false)
          void handleFile(e.dataTransfer.files?.[0])
        }}
        className={cn(
          "relative flex aspect-[4/3] w-full flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-dashed transition-colors",
          dragOver ? "border-[#f97316] bg-orange-950/40" : "border-orange-900/40 bg-[#2a1000]",
        )}
      >
        {preview ? (
          <img src={preview || "/placeholder.svg"} alt={label} className="h-full w-full object-contain" />
        ) : (
          <span className="flex flex-col items-center gap-2 px-4 text-center">
            <ImagePlus className="text-amber-200/40" size={26} />
            <span className="text-xs text-amber-200/40">{hint}</span>
          </span>
        )}

        {(uploading || uploaded) && (
          <span className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-black/60 text-white">
            {uploading ? <Loader2 size={14} className="animate-spin" /> : <Check size={14} />}
          </span>
        )}
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => void handleFile(e.target.files?.[0])}
      />
    </div>
  )
}
