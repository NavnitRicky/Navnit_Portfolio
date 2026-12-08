import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'

/**
 * Custom cursor (desktop, fine pointers only). A small accent dot follows
 * the pointer instantly; a ring lags behind and grows over interactive
 * elements. Native cursor is hidden via the .has-custom-cursor class
 * in index.css. Disabled entirely on touch / reduced-motion.
 */
export function Cursor() {
  const reduce = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [visible, setVisible] = useState(false)

  const mx = useMotionValue(-100)
  const my = useMotionValue(-100)
  const rx = useSpring(mx, { stiffness: 260, damping: 22, mass: 0.5 })
  const ry = useSpring(my, { stiffness: 260, damping: 22, mass: 0.5 })

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    if (!fine || reduce) return
    setEnabled(true)
    document.documentElement.classList.add('has-custom-cursor')

    const move = (e) => {
      mx.set(e.clientX)
      my.set(e.clientY)
      setVisible(true)
      const t = e.target
      setHovering(!!t.closest('a, button, input, textarea, select, label, [data-cursor]'))
    }
    const leave = () => setVisible(false)

    window.addEventListener('mousemove', move, { passive: true })
    document.documentElement.addEventListener('mouseleave', leave)
    return () => {
      window.removeEventListener('mousemove', move)
      document.documentElement.removeEventListener('mouseleave', leave)
      document.documentElement.classList.remove('has-custom-cursor')
    }
  }, [mx, my, reduce])

  if (!enabled) return null

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[100] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent"
        style={{ x: mx, y: my, opacity: visible ? 1 : 0 }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[100] -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/70"
        style={{ x: rx, y: ry, opacity: visible ? 1 : 0 }}
        animate={{
          width: hovering ? 52 : 34,
          height: hovering ? 52 : 34,
        }}
        transition={{ duration: 0.25 }}
      />
    </>
  )
}
