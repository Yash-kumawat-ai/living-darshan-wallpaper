import { useEffect, useState } from "react"

export interface ParallaxOffset {
  xOffset: number
  yOffset: number
}

export function useParallax(): ParallaxOffset {
  const [offset, setOffset] = useState<ParallaxOffset>({ xOffset: 0, yOffset: 0 })

  useEffect(() => {
    let curX = 0
    let curY = 0
    let tarX = 0
    let tarY = 0
    let rafId: number

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t

    // Gyroscope handler (mobile)
    const handleOrientation = (e: DeviceOrientationEvent) => {
      // gamma = left/right tilt (-90 to 90)
      // beta  = front/back tilt (-180 to 180)
      tarX = Math.max(-20, Math.min(20, e.gamma ?? 0))
      tarY = Math.max(-20, Math.min(20, (e.beta ?? 45) - 45))
    }

    // Mouse handler (desktop fallback)
    const handleMouse = (e: MouseEvent) => {
      tarX = (e.clientX / window.innerWidth - 0.5) * 30
      tarY = (e.clientY / window.innerHeight - 0.5) * 30
    }

    // Touch handler (mobile fallback if no gyro)
    const handleTouch = (e: TouchEvent) => {
      const touch = e.touches[0]
      if (!touch) return
      tarX = (touch.clientX / window.innerWidth - 0.5) * 30
      tarY = (touch.clientY / window.innerHeight - 0.5) * 30
    }

    // Smooth animation loop — very slow lerp = premium, incense-smoke feel
    const animate = () => {
      curX = lerp(curX, tarX, 0.04)
      curY = lerp(curY, tarY, 0.04)

      setOffset({
        xOffset: Number.parseFloat(curX.toFixed(2)),
        yOffset: Number.parseFloat(curY.toFixed(2)),
      })

      rafId = requestAnimationFrame(animate)
    }

    window.addEventListener("deviceorientation", handleOrientation)
    window.addEventListener("mousemove", handleMouse)
    window.addEventListener("touchmove", handleTouch, { passive: true })

    animate()

    return () => {
      window.removeEventListener("deviceorientation", handleOrientation)
      window.removeEventListener("mousemove", handleMouse)
      window.removeEventListener("touchmove", handleTouch)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return offset
}
