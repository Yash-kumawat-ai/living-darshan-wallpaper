import { createContext, useContext, useMemo, useState, type ReactNode } from "react"
import type { WallpaperTier } from "@/types"

/**
 * ---------------------------------------------------------------------------
 * STUBBED AUTH / TIER / ROLE LAYER
 * ---------------------------------------------------------------------------
 * This is a placeholder so the wallpaper feature works end-to-end in the
 * preview. Replace this provider with your real auth (Supabase auth +
 * `user_profiles` lookups for `role` and `tier`) when wiring into your app.
 *
 * The rest of the wallpaper feature only depends on the `useUser()` shape
 * below, so swapping the implementation requires no changes elsewhere.
 */

export type UserRole = "guest" | "user" | "admin"

interface UserContextValue {
  role: UserRole
  tier: WallpaperTier
  isAdmin: boolean
  /** Dev-only setters so you can preview every state without real auth. */
  setRole: (role: UserRole) => void
  setTier: (tier: WallpaperTier) => void
}

const UserContext = createContext<UserContextValue | null>(null)

export function UserProvider({ children }: { children: ReactNode }) {
  // Defaults: a logged-in admin on the free tier so every surface is reachable.
  const [role, setRole] = useState<UserRole>("admin")
  const [tier, setTier] = useState<WallpaperTier>("free")

  const value = useMemo<UserContextValue>(
    () => ({ role, tier, isAdmin: role === "admin", setRole, setTier }),
    [role, tier],
  )

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>
}

export function useUser(): UserContextValue {
  const ctx = useContext(UserContext)
  if (!ctx) throw new Error("useUser must be used within a UserProvider")
  return ctx
}

const TIER_RANK: Record<WallpaperTier, number> = {
  free: 0,
  devotee: 1,
  mahabhakt: 2,
}

/** Returns true if `userTier` meets or exceeds the wallpaper's required tier. */
export function tierAllows(userTier: WallpaperTier, required: WallpaperTier) {
  return TIER_RANK[userTier] >= TIER_RANK[required]
}
