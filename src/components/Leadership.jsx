import { leadership } from '../data/site'
import { Reveal, SectionLabel } from './Reveal'

export function Leadership() {
  return (
    <section id="leadership" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
      <Reveal>
        <SectionLabel>05 / Building Beyond Myself</SectionLabel>
        <h2 className="mt-4 max-w-4xl font-display text-4xl font-bold leading-[1.02] tracking-tight sm:text-5xl md:text-6xl">
          I Don&rsquo;t Just Build Applications. <span className="text-accent">I Build Initiatives.</span>
        </h2>
      </Reveal>

      <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {leadership.map((item, i) => (
          <Reveal key={item.title} delay={0.05 * i} className="bg-bg">
            <article className="group flex h-full flex-col justify-between gap-8 p-7 transition-colors hover:bg-bg-soft md:p-8">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-accent-text">{String(i + 1).padStart(2, '0')}</span>
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-line-strong transition-colors group-hover:bg-accent"
                />
              </div>
              <div>
                <h3 className="font-display text-2xl font-semibold leading-tight tracking-tight">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{item.detail}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
