import { ArrowUpRight, Check, Rocket } from 'lucide-react'
import { projects } from '../data/site'
import { Reveal, SectionLabel } from './Reveal'
import { Tilt } from './Tilt'

function TechLabels({ tech }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
      {tech.map((t) => (
        <li
          key={t}
          className="rounded-full border border-line px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted"
        >
          {t}
        </li>
      ))}
    </ul>
  )
}

function FlagshipProject({ project }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-line bg-bg-soft shadow-card transition-shadow hover:shadow-lift">
      <div className="grid lg:grid-cols-2">
        {/* Visual panel — typographic, no fake screenshot */}
        <div className="relative flex min-h-[22rem] flex-col justify-between overflow-hidden border-b border-line bg-bg p-8 md:p-10 lg:border-b-0 lg:border-r">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="animate-drift absolute -right-16 -top-16 h-72 w-72 rounded-full bg-accent/[0.12] blur-[90px]" />
            <div
              className="absolute inset-0 opacity-40"
              style={{
                backgroundImage:
                  'linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)',
                backgroundSize: '56px 56px',
                maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 20%, transparent 80%)',
                WebkitMaskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 20%, transparent 80%)',
              }}
            />
          </div>
          <div className="relative flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.25em] text-faint">
            <span>Flagship Project</span>
            <span className="text-accent-text">N° {project.number}</span>
          </div>
          <div className="relative">
            <p className="font-display text-[16vw] font-bold leading-[0.9] tracking-[-0.04em] sm:text-7xl lg:text-[4.6rem]">
              {project.title.split(' ').map((word, i, arr) => (
                <span key={word}>
                  {word}
                  {i < arr.length - 1 && <br />}
                </span>
              ))}
              <span className="text-accent">.</span>
            </p>
            {project.tagline && (
              <p className="mt-5 font-mono text-xs uppercase tracking-[0.25em] text-muted">{project.tagline}</p>
            )}
          </div>
          {project.liveLabel && (
            <div className="relative flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-faint">
              <span className="inline-block h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
              {project.liveLabel}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col p-8 md:p-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-accent-text">{project.role}</p>
          <h3 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-4xl">{project.title}</h3>
          <p className="mt-4 leading-relaxed text-muted">{project.description}</p>

          <ul className="mt-7 grid gap-x-6 gap-y-3 sm:grid-cols-2">
            {project.features.map((f) => (
              <li key={f} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" aria-hidden="true" />
                {f}
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <TechLabels tech={project.tech} />
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-4">
            {project.metrics.map((m) => (
              <div key={m.label} className="bg-bg-soft px-4 py-4">
                <dt className="sr-only">{m.label}</dt>
                <dd className="font-display text-xl font-bold text-fg">{m.value}</dd>
                <dd className="mt-1 font-mono text-[10px] uppercase leading-snug tracking-[0.14em] text-faint">
                  {m.label}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-8">
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent-ink shadow-card transition-all hover:scale-[1.03] hover:shadow-lift"
            >
              Visit Live Site
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </article>
  )
}

function SecondaryProject({ project, align = 'left' }) {
  return (
    <article className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-line bg-bg-soft p-8 shadow-card transition-all hover:border-line-strong hover:shadow-lift md:p-10">
      <div className="flex items-start justify-between gap-4">
        <p className="font-display text-6xl font-bold text-outline transition-colors group-hover:text-accent md:text-7xl">
          {project.number}
        </p>
        {project.kind === 'Concept' ? (
          <span className="rounded-full border border-accent/50 bg-accent-dim px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-accent-text">
            Concept
          </span>
        ) : (
          <span className="rounded-full border border-line px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            {project.kind}
          </span>
        )}
      </div>

      <div className="mt-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-accent-text">{project.role}</p>
        <h3 className="mt-3 font-display text-3xl font-bold tracking-tight">{project.title}</h3>
        <p className="mt-3 max-w-md leading-relaxed text-muted">{project.description}</p>
        <div className="mt-6">
          <TechLabels tech={project.tech} />
        </div>
      </div>

      <div className="mt-8">
        {project.url ? (
          <a
            href={project.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 border-b border-line-strong pb-1 font-mono text-xs uppercase tracking-[0.18em] text-fg transition-colors hover:border-accent hover:text-accent-text"
          >
            {project.urlLabel}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        ) : (
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-faint">
            Concept project — no live link yet
          </p>
        )}
      </div>
    </article>
  )
}

export function Projects() {
  const [flagship, ...rest] = projects
  return (
    <section id="projects" className="border-y border-line bg-bg-soft/60">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <Reveal>
          <SectionLabel>04 / Selected Work</SectionLabel>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
            <h2 className="font-display text-4xl font-bold leading-[1.02] tracking-tight sm:text-5xl md:text-6xl">
              From Ideas <span className="text-accent">to Reality.</span>
            </h2>
            <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.25em] text-faint">
              <Rocket className="h-4 w-4 text-accent-text" aria-hidden="true" />
              {String(projects.length).padStart(2, '0')} projects · 01 flagship
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="mt-14">
          <Tilt max={7} glare scale={1.01} className="rounded-2xl">
            <FlagshipProject project={flagship} />
          </Tilt>
        </Reveal>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {rest.map((p, i) => (
            <Reveal key={p.number} delay={0.1 + i * 0.1}>
              <Tilt max={7} glare scale={1.02} className="rounded-2xl">
                <SecondaryProject project={p} />
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
