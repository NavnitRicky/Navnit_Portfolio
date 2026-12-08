import { GraduationCap } from 'lucide-react'
import { about, person } from '../data/site'
import { Reveal, SectionLabel } from './Reveal'

export function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
      <Reveal>
        <SectionLabel>{about.label}</SectionLabel>
        <h2 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-[1.02] tracking-tight sm:text-5xl md:text-6xl">
          Curious Mind. <span className="text-accent">Builder&rsquo;s Mindset.</span>
        </h2>
      </Reveal>

      <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Text column */}
        <Reveal delay={0.1} className="lg:col-span-6">
          <div className="space-y-5 text-lg leading-relaxed text-muted">
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>

          <div className="mt-10 border-t border-line pt-8">
            <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.3em] text-accent-text">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              Education
            </p>
            <p className="mt-4 font-display text-2xl font-semibold leading-snug">{about.education.degree}</p>
            <dl className="mt-5 space-y-2 font-mono text-sm text-muted">
              <div className="flex flex-wrap gap-x-3">
                <dt className="text-faint">University</dt>
                <dd>{about.education.university}</dd>
              </div>
              <div className="flex flex-wrap gap-x-3">
                <dt className="text-faint">CGPA</dt>
                <dd>
                  <span className="text-accent-text">{about.education.cgpa}</span>
                </dd>
              </div>
              <div className="flex flex-wrap gap-x-3">
                <dt className="text-faint">Status</dt>
                <dd>{about.education.graduation}</dd>
              </div>
            </dl>
          </div>
        </Reveal>

        {/* Editorial image pair */}
        <div className="relative lg:col-span-6">
          <Reveal delay={0.15} className="relative z-10 ml-auto w-[72%] max-w-[380px]">
            <figure>
              <img
                src={person.profilePhoto}
                alt="Navnit Kumar — formal portrait"
                width="380"
                height="380"
                loading="lazy"
                className="aspect-square w-full rounded-2xl border border-line object-cover shadow-card"
              />
              <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-faint">
                The developer
              </figcaption>
            </figure>
          </Reveal>
          <Reveal delay={0.25} className="relative z-20 -mt-24 w-[52%] max-w-[280px] md:-mt-32">
            <figure>
              <img
                src={person.candidPhoto}
                alt="Navnit Kumar — candid photo at a café"
                width="460"
                height="1024"
                loading="lazy"
                className="aspect-[9/13] w-full rounded-2xl border border-line object-cover object-top shadow-card"
              />
              <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-faint">
                Off the screen
              </figcaption>
            </figure>
          </Reveal>
          <p
            aria-hidden="true"
            className="text-outline pointer-events-none absolute -bottom-6 right-0 hidden select-none font-display text-[7rem] font-bold leading-none lg:block"
          >
            NK
          </p>
        </div>
      </div>
    </section>
  )
}
