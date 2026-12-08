# Navnit Kumar — Beyond the Code

Personal portfolio for **Navnit Kumar** — software developer, founder of
[PadhaiXpress](https://padhaixpress.in), and YouTube creator.

> "Not Just Writing Code. Building Things That Matter."

## Stack

- React 19 + Vite 8
- Tailwind CSS v4 (CSS-first config, no `tailwind.config.js`)
- Framer Motion (scroll reveals, magnetic buttons, parallax)
- Lucide React icons (+ hand-drawn brand marks, since lucide no longer ships them)
- Self-hosted fonts via `@fontsource` (Space Grotesk / Inter / JetBrains Mono) — no Google Fonts at runtime
- Vercel serverless function (`api/contact.js`) + Nodemailer for the contact form

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deploy (Vercel)

1. Import this repo into Vercel (framework preset: Vite).
2. Set environment variables in **Project Settings → Environment Variables**:
   - `EMAIL_USER` — Gmail address that sends the contact-form mail
   - `EMAIL_PASS` — a Gmail **App Password** (Google Account → Security → 2-Step Verification → App passwords), not the account password
3. Redeploy.

If the env vars are missing, the contact form answers **HTTP 503** with an
honest message and a direct-email fallback — it never claims success.

## Content

- All site copy lives in `src/data/site.js` (single source of truth).
- YouTube videos are driven by `src/data/videos.js` — real videos from the
  Navnit Ricky channel (`@Navnit_Ricky`). Add `{ id, title }` entries (the
  11-character YouTube video ID) and the gallery renders real embedded
  players. No counts or fake videos.
- Resume download serves `public/NavnitKumar.pdf`.

## Binary assets (photos + resume)

The two photos and the resume PDF live in `assets/` as base64 **text**
(`*.b64`) because the repo is also pushed through a text-only channel. The
script `scripts/decode-assets.mjs` restores the real binary files into
`public/` and runs automatically before `dev` and `build` (`predev` /
`prebuild`), so `npm run build` and the Vercel build both produce the real
files. When pushing from your own machine with git, commit the real files
in `public/` directly — the decode step just re-writes identical bytes.

## Structure

```
api/
  contact.js            Vercel serverless contact-form handler
assets/
  *.b64                 photos + resume as base64 text (decoded at build time)
public/
  images/               navnit-profile.jpg (hero + about), navnit-candid.jpg (about)
  NavnitKumar.pdf       resume download — both decoded from assets/, git-ignored
  favicon.svg
scripts/
  decode-assets.mjs     restores binary assets from assets/*.b64 into public/
src/
  components/           Navbar, Hero, About, Skills, Experience, Projects,
                        Leadership, YouTube, Milestones, Contact, Footer,
                        Cursor, Magnetic, Reveal, BrandIcons
  data/                 site.js (all copy), videos.js (YouTube gallery)
  hooks/                useTheme.js (dark/light)
  App.jsx  main.jsx  index.css
```
