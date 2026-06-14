import { useEffect, useState } from "react"

export function useGyroPermission() {
  const [granted, setGranted] = useState(false)
  const [needsPermission, setNeedsPermission] = useState(false)

  useEffect(() => {
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent)

    if (!isIOS) {
      // Android and desktop: auto granted
      setGranted(true)
      setNeedsPermission(false)
      return
    }

    // iOS needs explicit permission
    if (typeof (DeviceOrientationEvent as any).requestPermission === "function") {
      // Respect a previously granted permission
      if (localStorage.getItem("gyro_permission") === "granted") {
        setGranted(true)
        setNeedsPermission(false)
      } else {
        setNeedsPermission(true)
      }
    } else {
      setGranted(true)
    }
  }, [])

  const requestPermission = async () => {
    try {
      const permission = await (DeviceOrientationEvent as any).requestPermission()
      if (permission === "granted") {
        setGranted(true)
        setNeedsPermission(false)
        localStorage.setItem("gyro_permission", "granted")
      }
    } catch (err) {
      console.error("Gyro permission error:", err)
    }
  }

  return { granted, needsPermission, requestPermission }
}
