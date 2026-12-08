import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'

/**
 * Thin accent scroll-progress bar pinned to the very top of the viewport,
 * above the header (z-50) and the mobile menu (z-60). Driven by the
 * page scroll position; the spring smooths it without lagging behind.
 */
export function ScrollProgress() {
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 })

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-accent"
      style={{ scaleX: reduce ? scrollYProgress : scaleX }}
    />
  )
}
