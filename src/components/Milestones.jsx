import { milestones } from '../data/site'
import { Reveal, SectionLabel } from './Reveal'

export function Milestones() {
  return (
    <section id="milestones" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
      <Reveal>
        <SectionLabel>07 / Milestones</SectionLabel>
        <h2 className="mt-4 font-display text-4xl font-bold leading-[1.02] tracking-tight sm:text-5xl md:text-6xl">
          Proof, <span className="text-accent">Not Promises.</span>
        </h2>
      </Reveal>

      <div className="mt-14">
        {milestones.map((m, i) => (
          <Reveal key={m.label} delay={0.04 * i}>
            <div className="group flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 border-t border-line py-6 transition-colors last:border-b hover:bg-bg-soft/60 md:py-7">
              <span className="font-display text-4xl font-bold tracking-tight transition-colors group-hover:text-accent-text sm:text-5xl md:text-6xl">
                {m.value}
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-muted md:text-sm">{m.label}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
