import { useRef } from 'react'
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

/**
 * Reusable pointer tilt wrapper. Rotates its child in 3D toward the cursor
 * (springs, capped at `max` degrees), with an optional light glare that
 * follows the pointer, an optional ambient glow halo, and a subtle hover
 * scale. Pointer position is tracked on the element itself; on entry a
 * gentle default tilt is applied, which matters for cards that embed an
 * iframe — the browser never delivers pointer movement over a
 * cross-origin iframe to the parent page, so without the entry tilt
 * those cards would not respond at all. Renders as a plain div under
 * prefers-reduced-motion, and ignores coarse pointers entirely.
 */
export function Tilt({ children, max = 7, scale = 1.02, glare = false, glow = false, className = '' }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)
  const scaleMV = useMotionValue(1)
  const glareX = useMotionValue(0)
  const glareY = useMotionValue(0)
  const hover = useMotionValue(0)
  const sRotateX = useSpring(rotateX, { stiffness: 220, damping: 18, mass: 0.4 })
  const sRotateY = useSpring(rotateY, { stiffness: 220, damping: 18, mass: 0.4 })
  const sScale = useSpring(scaleMV, { stiffness: 200, damping: 20 })
  const sHover = useSpring(hover, { stiffness: 200, damping: 20 })
  const glareBg = useMotionTemplate`radial-gradient(520px circle at ${glareX}px ${glareY}px, rgba(var(--glare-rgb), 0.09), transparent 60%)`

  if (reduce) {
    return <div className={className}>{children}</div>
  }

  const coarse = () => window.matchMedia('(pointer: coarse)').matches

  const onEnter = () => {
    if (coarse()) return
    const el = ref.current
    if (el) {
      const r = el.getBoundingClientRect()
      glareX.set(r.width / 2)
      glareY.set(r.height / 2)
    }
    // Gentle default tilt: the card responds even when the pointer comes
    // in over an embedded iframe (no movement events arrive from there).
    rotateX.set(2.5)
    rotateY.set(-2.5)
    scaleMV.set(scale)
    hover.set(1)
  }

  const onMove = (e) => {
    if (coarse()) return
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    rotateY.set((px - 0.5) * max * 2)
    rotateX.set((0.5 - py) * max * 2)
    glareX.set(e.clientX - r.left)
    glareY.set(e.clientY - r.top)
    scaleMV.set(scale)
    hover.set(1)
  }

  const onLeave = () => {
    rotateX.set(0)
    rotateY.set(0)
    scaleMV.set(1)
    hover.set(0)
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{
        transformPerspective: 1000,
        rotateX: sRotateX,
        rotateY: sRotateY,
        scale: sScale,
        transformStyle: 'preserve-3d',
      }}
      onMouseEnter={onEnter}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {glow && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-4 -z-10 rounded-[2rem] bg-accent/25 blur-2xl"
          style={{ opacity: sHover }}
        />
      )}
      {children}
      {glare && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 rounded-[inherit]"
          style={{ background: glareBg, opacity: sHover }}
        />
      )}
    </motion.div>
  )
}
