import { useState } from 'react'
import { AlertTriangle, CheckCircle2, Loader2, Mail, Send } from 'lucide-react'
import { contact, person } from '../data/site'
import { GithubIcon, LinkedinIcon, YoutubeIcon } from './BrandIcons'
import { Reveal, SectionLabel } from './Reveal'

const inputClass =
  'w-full rounded-lg border border-line bg-bg px-4 py-3.5 text-fg placeholder:text-faint outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/25'

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState('')

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  async function onSubmit(e) {
    e.preventDefault()
    if (status === 'sending') return
    setStatus('sending')
    setErrorMsg('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json().catch(() => ({}))
      if (res.ok) {
        setStatus('success')
        setForm({ name: '', email: '', subject: '', message: '' })
      } else {
        setStatus('error')
        setErrorMsg(data.error || `The server answered with ${res.status}.`)
      }
    } catch {
      setStatus('error')
      setErrorMsg('Could not reach the server. Check your connection and try again.')
    }
  }

  const mailto = `mailto:${person.email}?subject=${encodeURIComponent(form.subject || 'Hello Navnit')}&body=${encodeURIComponent(
    form.message ? `${form.message}\n\n— ${form.name} (${form.email})` : '',
  )}`

  return (
    <section id="contact" className="border-t border-line bg-bg-soft/60">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <Reveal>
          <SectionLabel>{contact.label}</SectionLabel>
          <h2 className="mt-4 max-w-4xl font-display text-5xl font-bold uppercase leading-[0.98] tracking-tight sm:text-6xl md:text-7xl">
            Good ideas
            <br />
            start with <span className="text-accent">a conversation.</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{contact.text}</p>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-12">
          {/* Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            {status === 'success' ? (
              <div
                role="status"
                className="flex min-h-[24rem] flex-col items-start justify-center rounded-2xl border border-accent/40 bg-accent-dim p-8 shadow-card md:p-10"
              >
                <CheckCircle2 className="h-10 w-10 text-accent-text" aria-hidden="true" />
                <h3 className="mt-5 font-display text-3xl font-bold tracking-tight">Message sent.</h3>
                <p className="mt-3 max-w-md leading-relaxed text-muted">
                  Thanks for reaching out — I&rsquo;ll get back to you as soon as I can. If it&rsquo;s urgent, email me
                  directly at {person.email}.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="mt-7 inline-flex h-11 items-center rounded-full border border-line-strong px-5 font-mono text-xs uppercase tracking-[0.16em] transition-colors hover:border-accent hover:text-accent-text"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="space-y-5" aria-label="Contact form">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="mb-2 block font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      value={form.name}
                      onChange={set('name')}
                      placeholder="Your name"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="mb-2 block font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={form.email}
                      onChange={set('email')}
                      placeholder="you@example.com"
                      className={inputClass}
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="contact-subject" className="mb-2 block font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    autoComplete="off"
                    value={form.subject}
                    onChange={set('subject')}
                    placeholder="What is this about?"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="contact-message" className="mb-2 block font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={6}
                    value={form.message}
                    onChange={set('message')}
                    placeholder="Tell me about your project, opportunity, or idea…"
                    className={`${inputClass} resize-y`}
                  />
                </div>

                {status === 'error' && (
                  <div role="alert" className="flex items-start gap-3 rounded-lg border border-yt/50 bg-yt/10 p-4 text-sm leading-relaxed">
                    <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-yt" aria-hidden="true" />
                    <p>
                      The message could not be sent. {errorMsg}{' '}
                      <a href={mailto} className="font-medium underline underline-offset-4">
                        Email me directly instead
                      </a>
                      .
                    </p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-accent px-7 font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent-ink shadow-card transition-all hover:scale-[1.03] hover:shadow-lift disabled:cursor-wait disabled:opacity-70"
                >
                  {status === 'sending' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Sending…
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </form>
            )}
          </Reveal>

          {/* Direct links */}
          <Reveal delay={0.18} className="lg:col-span-5">
            <div className="space-y-px overflow-hidden rounded-2xl border border-line bg-line shadow-card">
              {[
                { label: 'Email', value: person.email, href: `mailto:${person.email}`, Icon: Mail },
                { label: 'GitHub', value: 'github.com/NavnitRicky', href: person.github, Icon: GithubIcon },
                { label: 'LinkedIn', value: 'in/navnit-kumar-2b3564284', href: person.linkedin, Icon: LinkedinIcon },
                { label: 'YouTube', value: '@Navnit_Ricky', href: person.youtube, Icon: YoutubeIcon },
              ].map(({ label, value, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto:') ? undefined : '_blank'}
                  rel={href.startsWith('mailto:') ? undefined : 'noreferrer'}
                  className="group flex items-center gap-4 bg-bg px-6 py-5 transition-colors hover:bg-bg-soft"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-muted transition-colors group-hover:border-accent group-hover:text-accent-text">
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.25em] text-faint">{label}</span>
                    <span className="block truncate font-medium">{value}</span>
                  </span>
                  <span aria-hidden="true" className="ml-auto font-mono text-accent-text opacity-0 transition-opacity group-hover:opacity-100">
                    ↗
                  </span>
                </a>
              ))}
            </div>
            <p className="mt-6 font-mono text-[11px] uppercase leading-relaxed tracking-[0.22em] text-faint">
              Prefer email? Write to me directly — I read everything myself.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
