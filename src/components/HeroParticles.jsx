import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

/**
 * Lightweight 2D canvas particle field for the hero background.
 * ~60 slow-drifting dots with a gentle pointer parallax. Colors come
 * from CSS variables (--particle-accent / --particle-dot), so they
 * follow the theme: lime/off-white in dark, indigo/sky in light.
 * The animation loop pauses when the hero scrolls offscreen or the tab
 * is hidden, and never starts under prefers-reduced-motion or on coarse
 * pointers. Device pixel ratio is capped at 2. No WebGL, no dependencies.
 */
export function HeroParticles() {
  const ref = useRef(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (reduce) return
    if (window.matchMedia('(pointer: coarse)').matches) return
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const COUNT = 60
    let w = 0
    let h = 0
    let raf = 0
    let last = 0
    let mx = 0
    let my = 0
    // Theme-aware dot colors, read from CSS vars (re-read on theme change).
    let accentRgb = '217, 255, 61'
    let dotRgb = '245, 243, 239'
    const readColors = () => {
      const cs = getComputedStyle(document.documentElement)
      accentRgb = cs.getPropertyValue('--particle-accent').trim() || accentRgb
      dotRgb = cs.getPropertyValue('--particle-dot').trim() || dotRgb
    }
    readColors()
    const themeObserver = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.type === 'attributes' && m.attributeName === 'data-theme') readColors()
      }
    })
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })
    const dots = Array.from({ length: COUNT }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.7 + Math.random() * 1.7,
      speed: 0.00012 + Math.random() * 0.00045,
      alpha: 0.12 + Math.random() * 0.4,
      accent: Math.random() < 0.35,
      phase: Math.random() * Math.PI * 2,
      depth: 0.4 + Math.random() * 0.6,
    }))

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const rect = parent.getBoundingClientRect()
      w = rect.width
      h = rect.height
      canvas.width = Math.max(1, Math.round(w * dpr))
      canvas.height = Math.max(1, Math.round(h * dpr))
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
    }
    resize()

    const draw = (now) => {
      raf = requestAnimationFrame(draw)
      const dt = Math.min((now - last) / 16.7, 3) || 1
      last = now
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)
      for (const d of dots) {
        d.y -= d.speed * dt
        d.phase += 0.012 * dt
        if (d.y < -0.02) {
          d.y = 1.02
          d.x = Math.random()
        }
        const tw = 0.65 + 0.35 * Math.sin(d.phase)
        const px = (d.x + mx * 0.018 * d.depth) * w
        const py = d.y * h + Math.sin(d.phase * 0.7) * 5 + my * 10 * d.depth
        ctx.beginPath()
        ctx.arc(px, py, d.r, 0, Math.PI * 2)
        ctx.fillStyle = d.accent
          ? `rgba(${accentRgb}, ${(d.alpha * tw).toFixed(3)})`
          : `rgba(${dotRgb}, ${(d.alpha * tw).toFixed(3)})`
        ctx.fill()
      }
    }

    const start = () => {
      if (!raf) {
        last = performance.now()
        raf = requestAnimationFrame(draw)
      }
    }
    const stop = () => {
      if (raf) cancelAnimationFrame(raf)
      raf = 0
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !document.hidden) start()
        else stop()
      },
      { threshold: 0 },
    )
    io.observe(canvas)

    const onVisibility = () => {
      if (document.hidden) stop()
      else start()
    }
    const onMove = (e) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2
      my = (e.clientY / window.innerHeight - 0.5) * 2
    }
    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('resize', resize)

    return () => {
      stop()
      io.disconnect()
      themeObserver.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('resize', resize)
    }
  }, [reduce])

  if (reduce) return null
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0" />
}
