import { NavLink } from "react-router-dom"
import { Home, Sparkles, Upload } from "lucide-react"
import { useUser } from "@/lib/user-context"
import { cn } from "@/lib/utils"

const ITEMS = [
  { to: "/", label: "होम", icon: Home, end: true },
  { to: "/wallpaper", label: "दर्शन", icon: Sparkles, end: false },
]

export function BottomNav() {
  const { isAdmin } = useUser()

  const items = isAdmin
    ? [...ITEMS, { to: "/admin/wallpaper-upload", label: "अपलोड", icon: Upload, end: false }]
    : ITEMS

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-orange-900/30 bg-[#1a0800]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-md items-stretch justify-around px-2 pb-[env(safe-area-inset-bottom)] pt-2">
        {items.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className="flex flex-1 flex-col items-center gap-1 py-2"
          >
            {({ isActive }) => (
              <>
                <Icon
                  size={22}
                  className={cn("transition-colors", isActive ? "text-[#f97316]" : "text-amber-200/40")}
                />
                <span
                  className={cn(
                    "text-[11px] font-medium transition-colors",
                    isActive ? "text-[#f97316]" : "text-amber-200/40",
                  )}
                >
                  {label}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
