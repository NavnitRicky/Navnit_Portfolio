import { ArrowUp, Download, Mail } from 'lucide-react'
import { navLinks, person } from '../data/site'
import { GithubIcon, LinkedinIcon, YoutubeIcon } from './BrandIcons'
import { Magnetic } from './Magnetic'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-16 md:px-8 md:pt-20">
        <div className="flex flex-wrap items-start justify-between gap-8">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-accent-text">What&rsquo;s next?</p>
            <p className="mt-3 max-w-md text-lg leading-relaxed text-muted">
              Have an idea worth building? My inbox is always open.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Magnetic>
                <a
                  href={person.resume}
                  download
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-line-strong px-5 font-mono text-xs uppercase tracking-[0.16em] transition-colors hover:border-accent hover:text-accent-text"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download Resume
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href={`mailto:${person.email}`}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-accent px-5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent-ink shadow-card transition-all hover:scale-[1.03] hover:shadow-lift"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Email Me
                </a>
              </Magnetic>
            </div>
          </div>

          <nav aria-label="Footer navigation">
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-faint">Explore</p>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-muted transition-colors hover:text-accent-text">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-faint">Follow</p>
            <ul className="mt-4 flex gap-3">
              {[
                { label: 'GitHub', href: person.github, Icon: GithubIcon },
                { label: 'LinkedIn', href: person.linkedin, Icon: LinkedinIcon },
                { label: 'YouTube', href: person.youtube, Icon: YoutubeIcon },
              ].map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-accent-text"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Giant wordmark */}
        <p
          aria-hidden="true"
          className="mt-16 select-none text-center font-display text-[13.5vw] font-bold leading-none tracking-[-0.04em] text-fg/[0.07] lg:text-[11rem]"
        >
          NAVNIT KUMAR
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-faint">
          <p>© {year} Navnit Kumar</p>
          <p>Designed &amp; built by Navnit Kumar</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 rounded-full border border-line px-4 py-2 text-muted transition-colors hover:border-accent hover:text-accent-text"
            aria-label="Back to top"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}
