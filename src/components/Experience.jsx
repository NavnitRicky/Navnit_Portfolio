import { Briefcase, Check, MapPin } from 'lucide-react'
import { experience } from '../data/site'
import { Reveal, SectionLabel } from './Reveal'

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
      <Reveal>
        <SectionLabel>03 / Where I&rsquo;ve Worked</SectionLabel>
        <h2 className="mt-4 font-display text-4xl font-bold leading-[1.02] tracking-tight sm:text-5xl md:text-6xl">
          The Professional <span className="text-accent">Journey.</span>
        </h2>
      </Reveal>

      <div className="mt-14">
        {experience.map((job) => (
          <Reveal key={job.company} delay={0.1}>
            <article className="relative border-l-2 border-accent/70 pl-8 md:pl-12">
              <span
                aria-hidden="true"
                className="absolute -left-[9px] top-1 h-4 w-4 rounded-full border-2 border-accent bg-bg"
              />
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent-text">{job.period}</p>
                <p className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.2em] text-muted">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {job.location}
                </p>
              </div>

              <h3 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">{job.role}</h3>
              <p className="mt-2 flex items-center gap-2 text-lg text-muted">
                <Briefcase className="h-4 w-4 text-accent-text" aria-hidden="true" />
                {job.companyUrl ? (
                  <a
                    href={job.companyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent-text"
                  >
                    {job.company}
                  </a>
                ) : (
                  job.company
                )}
              </p>

              <ul className="mt-8 grid gap-x-10 gap-y-4 md:grid-cols-2">
                {job.achievements.map((a) => (
                  <li key={a} className="flex items-start gap-3 leading-relaxed text-muted">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-dim">
                      <Check className="h-3 w-3 text-accent-text" aria-hidden="true" />
                    </span>
                    {a}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}

        <Reveal delay={0.2}>
          <p className="mt-14 border-t border-line pt-6 font-mono text-[11px] uppercase leading-relaxed tracking-[0.25em] text-faint">
            Next chapter — open to internships, freelance work, and full-time opportunities.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
