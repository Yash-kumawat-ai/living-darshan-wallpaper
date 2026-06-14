import { BrowserRouter, Routes, Route } from "react-router-dom"
import { Toaster } from "sonner"
import { UserProvider } from "@/lib/user-context"
import { BottomNav } from "@/components/BottomNav"
import { AdminRoute } from "@/components/AdminRoute"
import { HomePage } from "@/pages/HomePage"
import { WallpaperPage } from "@/pages/WallpaperPage"
import { WallpaperUpload } from "@/pages/admin/WallpaperUpload"

export default function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <div className="mx-auto min-h-screen max-w-md bg-[#1a0800]">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/wallpapers" element={<WallpaperPage />} />
            <Route
              path="/admin/wallpaper-upload"
              element={
                <AdminRoute>
                  <WallpaperUpload />
                </AdminRoute>
              }
            />
          </Routes>
          <BottomNav />
        </div>
        <Toaster
          position="top-center"
          theme="dark"
          toastOptions={{
            style: {
              background: "#2a1000",
              border: "1px solid rgba(124,45,18,0.4)",
              color: "#fde9c8",
            },
          }}
        />
      </BrowserRouter>
    </UserProvider>
  )
}
