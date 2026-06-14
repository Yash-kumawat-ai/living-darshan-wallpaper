import type { ReactNode } from "react"
import { Navigate } from "react-router-dom"
import { useUser } from "@/lib/user-context"

/**
 * STUB admin guard. Swap `useUser().isAdmin` for your real role check
 * (e.g. a `user_profiles.role === 'admin'` lookup) when wiring into your app.
 */
export function AdminRoute({ children }: { children: ReactNode }) {
  const { isAdmin } = useUser()
  if (!isAdmin) return <Navigate to="/wallpapers" replace />
  return <>{children}</>
}
