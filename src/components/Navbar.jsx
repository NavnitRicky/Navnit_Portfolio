import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Moon, Sun, X, Download } from 'lucide-react'
import { navLinks, person } from '../data/site'
import { Magnetic } from './Magnetic'

const SECTION_IDS = ['about', 'skills', 'experience', 'projects', 'youtube', 'contact']

export function Navbar({ theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Scroll-spy: highlight the nav link for the section in view.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id)
        }
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open ])

  // NOTE: the mobile menu is rendered as a sibling of <header>, NOT inside it.
  // The header uses backdrop-blur when scrolled, and backdrop-filter makes
  // an element the containing block for fixed descendants — a menu nested
  // inside it would be sized to the header bar, its links overflowing with
  // no background behind them (page content, e.g. YouTube embeds, bleeding
  // through). As a sibling, `fixed inset-0` is relative to the viewport.
  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? 'border-b border-line bg-bg/85 shadow-card backdrop-blur-md' : 'border-b border-transparent'
        }`}
      >
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-[4.5rem] md:px-8"
        aria-label="Main navigation"
      >
        <a
          href="#top"
          className="font-display text-xl font-bold tracking-tight text-fg"
          aria-label="Navnit Kumar — back to top"
        >
          NAVNIT<span className="text-accent">.</span>
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => {
            const id = link.href.slice(1)
            const isActive = active === id
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`relative font-mono text-[11px] uppercase tracking-[0.22em] transition-colors ${
                    isActive ? 'text-fg' : 'text-muted hover:text-fg'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-1.5 left-0 h-px bg-accent transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0'
                    }`}
                    aria-hidden="true"
                  />
                </a>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-2 md:gap-3">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-fg transition-colors hover:border-line-strong hover:bg-bg-soft"
          >
            {theme === 'dark' ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
          </button>

          <Magnetic className="hidden sm:inline-block">
            <a
              href={person.resume}
              download
              className="inline-flex h-10 items-center gap-2 rounded-full bg-accent px-4 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent-ink shadow-card transition-all hover:scale-[1.03] hover:shadow-lift"
            >
              <Download className="h-3.5 w-3.5" />
              Resume
            </a>
          </Magnetic>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-fg lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] flex flex-col bg-bg px-6 pb-10 pt-5"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-xl font-bold tracking-tight">
                NAVNIT<span className="text-accent">.</span>
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <ul className="mt-14 flex flex-col gap-2">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * i, duration: 0.35 }}
                >
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 border-b border-line py-4"
                  >
                    <span className="font-mono text-xs text-accent-text">0{i + 1}</span>
                    <span className="font-display text-4xl font-semibold tracking-tight">{link.label}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="mt-auto flex flex-col gap-4">
              <a
                href={person.resume}
                download
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent-ink"
              >
                <Download className="h-4 w-4" /> Download Resume
              </a>
              <p className="text-center font-mono text-[11px] uppercase tracking-[0.25em] text-muted">
                {person.city}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
