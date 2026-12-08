import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Code2, Database, Server, Wrench, Globe } from 'lucide-react'
import { alsoToolkit, skillCategories } from '../data/site'
import { Reveal, SectionLabel } from './Reveal'

const icons = {
  frontend: Code2,
  backend: Server,
  database: Database,
  tools: Wrench,
  technologies: Globe,
}

export function Skills() {
  const [activeId, setActiveId] = useState('frontend')
  const active = skillCategories.find((c) => c.id === activeId)
  const reduce = useReducedMotion()

  return (
    <section id="skills" className="border-y border-line bg-bg-soft/60">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <Reveal>
          <SectionLabel>02 / Tools of the Trade</SectionLabel>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
            <h2 className="font-display text-4xl font-bold leading-[1.02] tracking-tight sm:text-5xl md:text-6xl">
              Things I <span className="text-accent">Build With.</span>
            </h2>
            <p className="max-w-xs font-mono text-[11px] uppercase leading-relaxed tracking-[0.2em] text-faint">
              Pick a category — no percentages, no fake levels. Just the tools I actually use.
            </p>
          </div>
        </Reveal>

        {/* Category tabs */}
        <Reveal delay={0.1}>
          <div
            className="mt-12 flex flex-wrap gap-2"
            role="tablist"
            aria-label="Skill categories"
          >
            {skillCategories.map((cat) => {
              const Icon = icons[cat.id]
              const selected = cat.id === activeId
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(cat.id)}
                  className={`flex items-center gap-2 rounded-full border px-4 py-2.5 font-mono text-xs uppercase tracking-[0.16em] transition-all ${
                    selected
                      ? 'border-accent bg-accent text-accent-ink'
                      : 'border-line text-muted hover:border-line-strong hover:text-fg'
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {cat.label}
                </button>
              )
            })}
          </div>
        </Reveal>

        {/* Skills panel */}
        <div className="mt-8 min-h-[11rem] border-t border-line pt-8">
          <AnimatePresence mode="wait">
            <motion.ul
              key={active.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className="flex flex-wrap gap-3"
              aria-label={`${active.label} skills`}
            >
              {active.skills.map((skill, i) => (
                <motion.li
                  key={skill}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={
                    reduce ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1, y: [0, -3, 0] }
                  }
                  transition={
                    reduce
                      ? { duration: 0.3, delay: 0.04 * i }
                      : {
                          opacity: { duration: 0.3, delay: 0.04 * i },
                          scale: { duration: 0.3, delay: 0.04 * i },
                          y: {
                            duration: 2.8,
                            delay: 0.7 + (i % 6) * 0.22,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          },
                        }
                  }
                  whileHover={reduce ? undefined : { scale: 1.05, rotateX: 5 }}
                  style={{ transformPerspective: 600 }}
                  className="group flex items-baseline gap-2 rounded-lg border border-line bg-bg px-4 py-3 transition-all hover:border-accent/60 hover:bg-accent-dim hover:shadow-card"
                >
                  <span className="font-mono text-[10px] text-accent-text">{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-display text-lg font-medium tracking-tight">{skill}</span>
                </motion.li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </div>

        {/* Also in the toolkit */}
        <Reveal delay={0.15}>
          <div className="mt-12 border-t border-line pt-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-faint">Also in my toolkit</p>
            <p className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
              {alsoToolkit.map((item) => (
                <span
                  key={item}
                  className="border-b border-line pb-1 font-mono text-sm text-muted transition-colors hover:border-accent hover:text-fg"
                >
                  {item}
                </span>
              ))}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
