// POST /api/contact — Vercel serverless function (plain Node handler).
//
// Sends the contact-form message to Navnit via Gmail (nodemailer).
// If EMAIL_USER / EMAIL_PASS are not configured, it answers 503 and
// never pretends the message was sent.

import nodemailer from 'nodemailer'

const TO = '2300090359csitmdie@gmail.com'

// Best-effort in-memory rate limiting (per serverless instance).
const hits = new Map()
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function rateLimited(ip) {
  const now = Date.now()
  const list = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS)
  list.push(now)
  hits.set(ip, list)
  return list.length > MAX_PER_WINDOW
}

function json(res, status, body) {
  res.status(status)
  res.setHeader('Content-Type', 'application/json')
  res.end(JSON.stringify(body))
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = ''
    req.on('data', (chunk) => {
      raw += chunk
      if (raw.length > 100 * 1024) {
        reject(new Error('Body too large'))
        req.destroy()
      }
    })
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {})
      } catch {
        reject(new Error('Invalid JSON'))
      }
    })
    req.on('error', reject)
  })
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return json(res, 405, { error: 'Method not allowed. Use POST.' })
  }

  const ip = req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.socket?.remoteAddress || 'unknown'
  if (rateLimited(ip)) {
    return json(res, 429, { error: 'Too many messages. Please try again in a few minutes.' })
  }

  let body
  try {
    body = await readBody(req)
  } catch {
    return json(res, 400, { error: 'Invalid request body.' })
  }

  const name = String(body.name || '').trim()
  const email = String(body.email || '').trim()
  const subject = String(body.subject || '').trim()
  const message = String(body.message || '').trim()

  if (!name || name.length > 120) {
    return json(res, 400, { error: 'Please provide your name.' })
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 160) {
    return json(res, 400, { error: 'Please provide a valid email address.' })
  }
  if (!message || message.length > 5000) {
    return json(res, 400, { error: 'Please write a message.' })
  }

  const { EMAIL_USER, EMAIL_PASS } = process.env
  if (!EMAIL_USER || !EMAIL_PASS) {
    // Email is not configured on this deployment — say so honestly.
    return json(res, 503, {
      error:
        'Email delivery is not configured on this site yet. Please email Navnit directly at 2300090359csitmdie@gmail.com.',
    })
  }

  try {
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: { user: EMAIL_USER, pass: EMAIL_PASS },
    })

    await transporter.sendMail({
      from: `"Portfolio Contact" <${EMAIL_USER}>`,
      to: TO,
      replyTo: email,
      subject: `Portfolio: ${subject || 'New message'} — ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject || '(none)'}\n\n${message}`,
      html: `<p><strong>Name:</strong> ${escapeHtml(name)}</p><p><strong>Email:</strong> ${escapeHtml(email)}</p><p><strong>Subject:</strong> ${escapeHtml(subject || '(none)')}</p><hr /><p>${escapeHtml(message).replace(/\n/g, '<br />')}</p>`,
    })

    return json(res, 200, { ok: true })
  } catch {
    return json(res, 502, { error: 'The email service failed. Please email Navnit directly instead.' })
  }
}
