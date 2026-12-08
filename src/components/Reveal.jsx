import { motion, useReducedMotion } from 'framer-motion'

/**
 * Reusable scroll reveal. Fades + rises content into view once.
 * Respects prefers-reduced-motion (renders instantly, no animation).
 */
export function Reveal({ children, delay = 0, y = 28, className = '' }) {
  const reduce = useReducedMotion()
  if (reduce) {
    return <div className={className}>{children}</div>
  }
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

/** Small mono section label used across sections, e.g. "01 / THE PERSON BEHIND THE SCREEN". */
export function SectionLabel({ children, className = '' }) {
  return (
    <p
      className={`font-mono text-[11px] tracking-[0.3em] text-accent-text uppercase ${className}`}
    >
      {children}
    </p>
  )
}
