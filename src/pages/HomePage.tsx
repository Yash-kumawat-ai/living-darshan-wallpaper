import { Link } from "react-router-dom"
import { Sparkles } from "lucide-react"

export function HomePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 pb-28 text-center">
      <span className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#2a1000] text-[#f97316] ring-1 ring-orange-900/40">
        <Sparkles size={28} />
      </span>
      <h1 className="bg-gradient-to-b from-amber-200 to-[#f97316] bg-clip-text font-serif text-5xl font-bold text-transparent text-balance">
        हरि कीर्तन
      </h1>
      <p className="mt-3 max-w-xs text-sm leading-relaxed text-amber-200/50 text-pretty">
        जीवंत दर्शन — feel the deity come alive through subtle, sacred depth. Like standing inside a
        temple during darshan.
      </p>
      <Link
        to="/wallpaper"
        className="mt-8 rounded-full bg-[#f97316] px-8 py-3.5 font-semibold text-white shadow-lg shadow-orange-900/50"
      >
        दर्शन शुरू करें
      </Link>
    </div>
  )
}
