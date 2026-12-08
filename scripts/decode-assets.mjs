// Decodes the base64-encoded binary assets in ./assets into ./public.
//
// Why this exists: the repo is pushed through a text-only GitHub channel,
// so the two photos and the resume PDF live in ./assets as base64 text.
// This script (run automatically before `dev` and `build` via the
// `predev` / `prebuild` npm scripts) restores the real binary files
// into public/, where Vite serves/copies them like any other asset.
// It is idempotent and uses only Node built-ins.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

const assets = [
  ['assets/navnit-profile.jpg.b64', 'public/images/navnit-profile.jpg'],
  ['assets/navnit-candid.jpg.b64', 'public/images/navnit-candid.jpg'],
  ['assets/NavnitKumar.pdf.b64', 'public/NavnitKumar.pdf'],
]

for (const [src, dest] of assets) {
  const b64 = readFileSync(join(root, src), 'utf8').replace(/\s+/g, '')
  const out = join(root, dest)
  mkdirSync(dirname(out), { recursive: true })
  writeFileSync(out, Buffer.from(b64, 'base64'))
  console.log(`decoded ${src} -> ${dest}`)
}
