"use client"

import * as React from "react"

type Pulse = {
  axis: "h" | "v"
  line: number
  pos: number
  speed: number
  length: number
  color: string
  alpha: number
}

/**
 * Interactive orthogonal pixel-circuit lattice echoing Tikxel's geometric mark.
 * Pauses automatically when offscreen, hidden, or under prefers-reduced-motion.
 */
export function HeroCircuitCanvas() {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null)
  const pointerRef = React.useRef<{ x: number; y: number; active: boolean }>({ x: -999, y: -999, active: false })

  React.useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const cell = 44
    let width = 0
    let height = 0
    let rafId = 0
    let visible = true
    let pulses: Pulse[] = []

    const createPulses = () => {
      const cols = Math.max(4, Math.floor(width / cell))
      const rows = Math.max(4, Math.floor(height / cell))
      const next: Pulse[] = []
      const count = Math.min(18, Math.max(8, Math.floor((cols + rows) / 2.2)))
      for (let i = 0; i < count; i += 1) {
        const axis = i % 2 === 0 ? "h" : "v"
        const isTeal = i % 3 === 0
        next.push({
          axis,
          line: axis === "h" ? (1 + ((i * 3) % Math.max(1, rows - 1))) : (1 + ((i * 5) % Math.max(1, cols - 1))),
          pos: Math.random() * (axis === "h" ? width : height),
          speed: (0.45 + (i % 4) * 0.22) * (i % 5 === 0 ? -1 : 1),
          length: 56 + (i % 3) * 28,
          color: isTeal ? "#14b8a6" : "#3b82f6",
          alpha: isTeal ? 0.52 : 0.45
        })
      }
      pulses = next
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      createPulses()
    }

    const drawFrame = () => {
      const isDark = document.documentElement.classList.contains("dark")
      ctx.clearRect(0, 0, width, height)

      // Orthogonal precision hairlines
      ctx.strokeStyle = isDark ? "rgba(148, 163, 184, 0.08)" : "rgba(15, 23, 42, 0.055)"
      ctx.lineWidth = 1
      ctx.beginPath()
      for (let x = 0; x <= width; x += cell) {
        ctx.moveTo(x + 0.5, 0)
        ctx.lineTo(x + 0.5, height)
      }
      for (let y = 0; y <= height; y += cell) {
        ctx.moveTo(0, y + 0.5)
        ctx.lineTo(width, y + 0.5)
      }
      ctx.stroke()

      // Intersection pixel ticks (pointer-reactive glow)
      const pointer = pointerRef.current
      for (let x = 0; x <= width; x += cell) {
        for (let y = 0; y <= height; y += cell) {
          let highlight = 0
          if (pointer.active) {
            const dx = x - pointer.x
            const dy = y - pointer.y
            const dist = Math.hypot(dx, dy)
            if (dist < 170) highlight = 1 - dist / 170
          }
          if (highlight > 0.05) {
            ctx.fillStyle = `rgba(37, 99, 235, ${0.15 + highlight * 0.55})`
            const size = 2.4 + highlight * 2.2
            ctx.fillRect(x - size / 2, y - size / 2, size, size)
          } else {
            ctx.fillStyle = isDark ? "rgba(148, 163, 184, 0.16)" : "rgba(15, 23, 42, 0.1)"
            ctx.fillRect(x - 1, y - 1, 2, 2)
          }
        }
      }

      // Travelling signal pulses along grid tracks
      if (!reducedMotion) {
        for (const p of pulses) {
          p.pos += p.speed
          if (p.axis === "h") {
            if (p.speed > 0 && p.pos - p.length > width) p.pos = -p.length
            if (p.speed < 0 && p.pos + p.length < 0) p.pos = width + p.length
            const y = p.line * cell + 0.5
            const x0 = p.speed > 0 ? p.pos - p.length : p.pos + p.length
            const grad = ctx.createLinearGradient(x0, y, p.pos, y)
            grad.addColorStop(0, "rgba(59, 130, 246, 0)")
            grad.addColorStop(1, p.color)
            ctx.save()
            ctx.globalAlpha = isDark ? p.alpha + 0.2 : p.alpha
            ctx.strokeStyle = grad
            ctx.lineWidth = 1.75
            ctx.beginPath()
            ctx.moveTo(x0, y)
            ctx.lineTo(p.pos, y)
            ctx.stroke()
            ctx.fillStyle = p.color
            ctx.fillRect(p.pos - 2, y - 2, 4, 4)
            ctx.restore()
          } else {
            if (p.speed > 0 && p.pos - p.length > height) p.pos = -p.length
            if (p.speed < 0 && p.pos + p.length < 0) p.pos = height + p.length
            const x = p.line * cell + 0.5
            const y0 = p.speed > 0 ? p.pos - p.length : p.pos + p.length
            const grad = ctx.createLinearGradient(x, y0, x, p.pos)
            grad.addColorStop(0, "rgba(20, 184, 166, 0)")
            grad.addColorStop(1, p.color)
            ctx.save()
            ctx.globalAlpha = isDark ? p.alpha + 0.2 : p.alpha
            ctx.strokeStyle = grad
            ctx.lineWidth = 1.75
            ctx.beginPath()
            ctx.moveTo(x, y0)
            ctx.lineTo(x, p.pos)
            ctx.stroke()
            ctx.fillStyle = p.color
            ctx.fillRect(x - 2, p.pos - 2, 4, 4)
            ctx.restore()
          }
        }
      }
    }

    const tick = () => {
      if (!visible || document.hidden) {
        rafId = 0
        return
      }
      drawFrame()
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(tick)
      }
    }

    const start = () => {
      if (!rafId) tick()
    }

    resize()
    start()

    const observer = new IntersectionObserver(
      (entries) => {
        visible = Boolean(entries[0]?.isIntersecting)
        if (visible) start()
      },
      { threshold: 0.05 }
    )
    observer.observe(canvas)

    const onVisibility = () => {
      if (!document.hidden && visible) start()
    }
    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointerRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top, active: true }
      if (reducedMotion) drawFrame()
    }
    const onLeave = () => {
      pointerRef.current.active = false
      if (reducedMotion) drawFrame()
    }

    window.addEventListener("resize", resize)
    document.addEventListener("visibilitychange", onVisibility)
    window.addEventListener("pointermove", onMove, { passive: true })
    window.addEventListener("pointerleave", onLeave)

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      observer.disconnect()
      window.removeEventListener("resize", resize)
      document.removeEventListener("visibilitychange", onVisibility)
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerleave", onLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full [mask-image:radial-gradient(ellipse_85%_80%_at_50%_40%,#000_55%,transparent_100%)]"
    />
  )
}
