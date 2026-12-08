import { useRef } from 'react'
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowDown, MapPin } from 'lucide-react'
import { person } from '../data/site'
import { GithubIcon, LinkedinIcon, YoutubeIcon } from './BrandIcons'
import { Magnetic } from './Magnetic'
import { Tilt } from './Tilt'
import { HeroParticles } from './HeroParticles'
import { FloatingShapes } from './FloatingShapes'
import { Mail } from 'lucide-react'

const line = {
  hidden: { y: '110%' },
  show: (i) => ({
    y: '0%',
    transition: { duration: 0.9, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
}

function AnimatedLine({ children, index, className = '' }) {
  const reduce = useReducedMotion()
  if (reduce) return <span className={`block ${className}`}>{children}</span>
  return (
    <span className="block overflow-hidden pb-1">
      <motion.span
        className={`block ${className}`}
        variants={line}
        custom={index}
        initial="hidden"
        animate="show"
      >
        {children}
      </motion.span>
    </span>
  )
}

export function Hero() {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const photoY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 90])
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -60])

  // Gentle mouse parallax on the hero grid (desktop fine pointers only).
  const gridX = useMotionValue(0)
  const gridSX = useSpring(gridX, { stiffness: 50, damping: 20, mass: 0.6 })
  const onHeroMove = (e) => {
    if (reduce || window.matchMedia('(pointer: coarse)').matches) return
    const r = ref.current?.getBoundingClientRect()
    if (!r) return
    gridX.set(((e.clientX - r.left) / r.width - 0.5) * 12)
  }
  const onHeroLeave = () => gridX.set(0)

  const socials = [
    { label: 'GitHub', href: person.github, Icon: GithubIcon },
    { label: 'LinkedIn', href: person.linkedin, Icon: LinkedinIcon },
    { label: 'YouTube', href: person.youtube, Icon: YoutubeIcon },
    { label: 'Email', href: `mailto:${person.email}`, Icon: null },
  ]

  return (
    <section id="top" ref={ref} onMouseMove={onHeroMove} onMouseLeave={onHeroLeave} className="relative overflow-hidden pt-28 md:pt-32">
      {/* Ambient background: gradient wash (light) / drifting accent glow + faint grid + particles + 3D shapes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="hero-wash absolute inset-0" />
        <div className="animate-drift absolute -top-40 right-[-10%] h-[34rem] w-[34rem] rounded-full bg-accent/[0.07] blur-[120px]" />
        <div className="hero-blob-sky absolute bottom-[-20%] left-[-10%] h-[28rem] w-[28rem] rounded-full bg-accent/[0.05] blur-[110px]" />
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              'linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
            maskImage: 'radial-gradient(ellipse 90% 70% at 50% 30%, black 30%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse 90% 70% at 50% 30%, black 30%, transparent 75%)',
          }}
        />
        <HeroParticles />
        <FloatingShapes />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <motion.div style={{ x: gridSX, y: textY }} className="grid items-center gap-12 pb-16 lg:grid-cols-12 lg:gap-6 lg:pb-24">
          {/* Copy */}
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="mb-6 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.32em] text-accent-text"
            >
              <span className="inline-block h-px w-10 bg-accent" aria-hidden="true" />
              Independent Developer &amp; Creator
            </motion.p>

            <h1 className="font-display text-[13.5vw] font-bold leading-[0.95] tracking-[-0.03em] sm:text-7xl lg:text-[5.6rem] xl:text-[6.4rem]">
              <AnimatedLine index={0}>Hello, I&rsquo;m</AnimatedLine>
              <AnimatedLine index={1}>
                Navnit <span className="text-accent">Kumar</span>
                <span className="text-accent">.</span>
              </AnimatedLine>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.55 }}
              className="mt-7 max-w-xl text-lg leading-relaxed text-muted md:text-xl"
            >
              I turn ideas into digital products, build experiences through technology, and document the journey
              along the way.
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.7 }}
              className="mt-5 font-mono text-[11px] uppercase tracking-[0.3em] text-faint md:text-xs"
            >
              Software Developer <span className="text-accent">/</span> Entrepreneur{' '}
              <span className="text-accent">/</span> Creator
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.85 }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <Magnetic>
                <a
                  href="#about"
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent-ink shadow-card transition-all hover:scale-[1.03] hover:shadow-lift"
                >
                  Explore My Universe
                  <ArrowDown className="h-4 w-4" />
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href="#contact"
                  className="inline-flex h-12 items-center rounded-full border border-line-strong px-6 font-mono text-xs font-medium uppercase tracking-[0.16em] text-fg transition-colors hover:border-accent hover:text-accent-text"
                >
                  Let&rsquo;s Talk
                </a>
              </Magnetic>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 1 }}
              className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3"
            >
              <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                <span className="animate-pulse-dot inline-block h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                {person.status}
              </span>
              <span className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                <MapPin className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
                {person.location}
              </span>
              <span className="flex items-center gap-3 border-l border-line pl-6" aria-label="Social links">
                {socials.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('mailto:') ? undefined : '_blank'}
                    rel={href.startsWith('mailto:') ? undefined : 'noreferrer'}
                    aria-label={label}
                    className="text-muted transition-colors hover:text-accent-text"
                  >
                    {Icon ? <Icon className="h-[18px] w-[18px]" /> : <Mail className="h-[18px] w-[18px]" />}
                  </a>
                ))}
              </span>
            </motion.div>
          </div>

          {/* Portrait */}
          <motion.div
            style={{ y: photoY }}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.35 }}
            className="relative mx-auto w-full max-w-[320px] lg:col-span-5 lg:max-w-[380px]"
          >
            <Tilt max={8} scale={1.02} glare glow className="relative rounded-t-[10rem]">
              <div className="relative overflow-hidden rounded-t-[10rem] border border-line bg-bg-soft shadow-card">
                <img
                  src={person.profilePhoto}
                  alt="Portrait of Navnit Kumar"
                  width="380"
                  height="380"
                  fetchPriority="high"
                  className="aspect-square w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/25 via-transparent to-transparent"
                />
              </div>
            </Tilt>
            <div className="mt-4 flex items-start justify-between gap-4 font-mono text-[11px] uppercase leading-relaxed tracking-[0.2em] text-muted">
              <span>
                Navnit Kumar
                <br />
                <span className="text-faint">Founder, PadhaiXpress</span>
              </span>
              <span className="text-right text-accent-text">Est. 2023</span>
            </div>
            <div
              aria-hidden="true"
              className="absolute -right-4 -top-4 -z-10 h-full w-full rounded-t-[10rem] border border-accent/40"
            />
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="mb-10 flex flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.35em] text-faint transition-colors hover:text-fg"
          aria-label="Scroll to About section"
        >
          Scroll
          <span className="flex h-9 w-5 items-start justify-center rounded-full border border-line-strong p-1.5">
            <span className="animate-scroll-dot block h-2 w-[3px] rounded-full bg-accent" />
          </span>
        </motion.a>
      </div>

      {/* Roles marquee */}
      <div aria-hidden="true" className="relative overflow-hidden border-y border-line py-3">
        <motion.div
          className="flex w-max whitespace-nowrap font-display text-lg font-medium tracking-wide text-faint"
          animate={reduce ? undefined : { x: ['0%', '-50%'] }}
          transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
        >
          {[0, 1].map((half) => (
            <span key={half} className="flex">
              {['Software Developer', 'Entrepreneur', 'Creator', 'Founder — PadhaiXpress', 'Full-Stack Developer'].map(
                (role) => (
                  <span key={`${half}-${role}`} className="flex items-center">
                    <span className="px-6">{role}</span>
                    <span className="text-accent">✦</span>
                  </span>
                ),
              )}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
