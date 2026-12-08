import { Play } from 'lucide-react'
import { person, youtube } from '../data/site'
import { videos } from '../data/videos'
import { YoutubeIcon } from './BrandIcons'
import { Reveal, SectionLabel } from './Reveal'
import { Tilt } from './Tilt'

export function YouTube() {
  return (
    <section id="youtube" className="border-y border-line bg-bg-soft/60">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <Reveal>
          <SectionLabel>06 / Behind the Camera</SectionLabel>
          <h2 className="mt-4 font-display text-4xl font-bold leading-[1.02] tracking-tight sm:text-5xl md:text-6xl">
            Life Beyond <span className="text-yt">the Screen.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          {/* Channel card */}
          <Reveal delay={0.1} className="lg:col-span-5">
            <Tilt max={5} scale={1.015} className="rounded-2xl">
              <article className="overflow-hidden rounded-2xl border border-line bg-bg shadow-card">
                <div className="relative flex h-36 items-center justify-center bg-gradient-to-br from-yt/25 via-bg to-bg md:h-44">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-yt text-white shadow-lg shadow-yt/30">
                    <Play className="ml-1 h-7 w-7 fill-current" aria-hidden="true" />
                  </span>
                  <span
                    aria-hidden="true"
                    className="animate-play-ring pointer-events-none absolute left-1/2 top-1/2 -ml-8 -mt-8 h-16 w-16 rounded-full border border-white/50"
                  />
                <span className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white">
                  <YoutubeIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  YouTube
                </span>
              </div>
              <div className="p-7 md:p-8">
                <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.25em] text-muted">
                  <YoutubeIcon className="h-4 w-4 text-yt" />
                  Channel
                </p>
                <h3 className="mt-3 font-display text-3xl font-bold tracking-tight">{youtube.channel}</h3>
                <p className="mt-2 font-mono text-xs uppercase leading-relaxed tracking-[0.18em] text-accent-text">
                  {youtube.channelDescription}
                </p>
                <p className="mt-3 leading-relaxed text-muted">{youtube.description}</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href={person.youtubeSubscribe}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-yt px-5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-white transition-transform hover:scale-[1.03]"
                  >
                    <YoutubeIcon className="h-4 w-4" />
                    Subscribe
                  </a>
                  <a
                    href={person.youtube}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-11 items-center rounded-full border border-line-strong px-5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-fg transition-colors hover:border-yt hover:text-yt"
                  >
                    Visit Channel
                  </a>
                </div>
              </div>
            </article>
            </Tilt>
          </Reveal>

          {/* Videos gallery — driven by src/data/videos.js */}
          <Reveal delay={0.18} className="lg:col-span-7">
            {videos.length === 0 ? (
              <div className="flex h-full min-h-[16rem] flex-col items-start justify-center rounded-2xl border border-dashed border-line-strong p-8 md:p-10">
                <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-accent-text">Latest videos</p>
                <p className="mt-4 max-w-md font-display text-2xl font-semibold leading-snug tracking-tight">
                  New videos will appear here once they&rsquo;re added.
                </p>
                <p className="mt-3 max-w-md leading-relaxed text-muted">
                  The gallery is wired up — videos are added one line at a time in the site&rsquo;s video config.
                  Until then, the channel and subscribe button above are the way to follow along.
                </p>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2">
                {videos.map((video) => (
                  <Tilt key={video.id} max={5} scale={1.015} className="rounded-2xl">
                    <article className="overflow-hidden rounded-2xl border border-line bg-bg shadow-card">
                      <div className="relative aspect-video w-full">
                        <iframe
                          src={`https://www.youtube-nocookie.com/embed/${video.id}`}
                          title={video.title || 'YouTube video'}
                          loading="lazy"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          allowFullScreen
                          className="absolute inset-0 h-full w-full"
                        />
                      </div>
                      <p className="p-4 font-display text-base font-medium leading-snug">{video.title}</p>
                    </article>
                  </Tilt>
                ))}
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
