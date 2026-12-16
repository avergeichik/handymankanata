// The site is static, so this worker is everything behind it.
//
//   POST /request  a service request from the booking form (multipart, with
//                  up to six JPEG photos). Sent to the owner by Telegram and/or
//                  email in parallel; one channel failing does not lose the
//                  other. If ACK_FROM_EMAIL is set, the customer also gets an
//                  automatic acknowledgement.

import { Buffer } from 'node:buffer'

const LIMITS = { name: 100, phone: 40, email: 150, address: 200, service: 80, date: 10, message: 3000 }
const MAX_PHOTOS = 6
const MAX_PHOTO_BYTES = 2 * 1024 * 1024
const MAX_BODY_BYTES = MAX_PHOTOS * MAX_PHOTO_BYTES + 32 * 1024

const json = (status, body, headers) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', ...headers } })

const allowedOrigins = (env) => (env.ALLOWED_ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean)

const escapeHtml = (value) =>
  String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const labels = [
  ['name', 'Name'], ['phone', 'Phone'], ['email', 'Email'], ['address', 'Address'],
  ['service', 'Service'], ['date', 'Preferred date'],
]

function readFields(form) {
  const fields = {}
  for (const [key, max] of Object.entries(LIMITS)) {
    const value = form.get(key)
    fields[key] = typeof value === 'string' ? value.trim().slice(0, max) : ''
  }
  for (const key of ['name', 'phone', 'email', 'message']) {
    if (!fields[key]) return { error: `${key} is required` }
  }
  // Deliberately loose: the point is to catch typos.
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) return { error: 'email looks invalid' }
  if (fields.date && !/^\d{4}-\d{2}-\d{2}$/.test(fields.date)) return { error: 'date looks invalid' }
  return { fields }
}

async function readPhotos(form) {
  const files = form.getAll('photos')
  if (files.length > MAX_PHOTOS) return { error: 'Too many photos' }
  const photos = []
  for (const [i, file] of files.entries()) {
    if (typeof file === 'string' || file.size > MAX_PHOTO_BYTES) return { error: 'Invalid photo' }
    // The form only ever sends JPEG. Checking the first bytes keeps other
    // files out of the chat and the inbox.
    const bytes = new Uint8Array(await file.arrayBuffer())
    if (bytes[0] !== 0xff || bytes[1] !== 0xd8 || bytes[2] !== 0xff) return { error: 'Invalid photo' }
    photos.push({ name: `photo-${i + 1}.jpg`, bytes })
  }
  return { photos }
}

async function isHuman(token, request, env) {
  if (!env.TURNSTILE_SECRET) return true
  if (typeof token !== 'string' || !token) return false
  const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: new URLSearchParams({
      secret: env.TURNSTILE_SECRET,
      response: token,
      remoteip: request.headers.get('CF-Connecting-IP') || '',
    }),
  })
  return response.ok && (await response.json()).success === true
}

async function telegram(env, method, init) {
  const response = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/${method}`, { method: 'POST', ...init })
  if (!response.ok) throw new Error(`Telegram ${response.status}: ${await response.text()}`)
}

async function sendTelegram(fields, photos, env) {
  if (!env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_CHAT_ID) throw new Error('Telegram is not configured')

  const lines = [
    '<b>Заявка с handymankanata</b>', '',
    ...labels.filter(([k]) => fields[k]).map(([k, label]) => `<b>${label}:</b> ${escapeHtml(fields[k])}`),
    '', escapeHtml(fields.message),
  ]
  await telegram(env, 'sendMessage', {
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: env.TELEGRAM_CHAT_ID,
      parse_mode: 'HTML',
      disable_web_page_preview: true,
      text: lines.join('\n'),
    }),
  })

  if (!photos.length) return
  // The request itself is already in the chat, so a failure here is logged
  // and does not mark the channel as failed.
  try {
    const form = new FormData()
    form.append('chat_id', env.TELEGRAM_CHAT_ID)
    const blob = ({ bytes }) => new Blob([bytes], { type: 'image/jpeg' })
    if (photos.length === 1) {
      form.append('photo', blob(photos[0]), photos[0].name)
      await telegram(env, 'sendPhoto', { body: form })
    } else {
      form.append('media', JSON.stringify(photos.map((_, i) => ({ type: 'photo', media: `attach://p${i}` }))))
      photos.forEach((p, i) => form.append(`p${i}`, blob(p), p.name))
      await telegram(env, 'sendMediaGroup', { body: form })
    }
  } catch (error) {
    console.error('telegram photos failed:', error)
  }
}

async function resend(env, message) {
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(message),
  })
  if (!response.ok) throw new Error(`Resend ${response.status}: ${await response.text()}`)
}

async function sendOwnerEmail(fields, photos, env) {
  if (!env.RESEND_API_KEY || !env.OWNER_EMAIL) throw new Error('Email is not configured')
  const rows = labels
    .filter(([k]) => fields[k])
    .map(([k, label]) => `<tr><td style="padding:6px 16px 6px 0;color:#6b7280">${label}</td><td style="padding:6px 0"><b>${escapeHtml(fields[k])}</b></td></tr>`)
    .join('')
  await resend(env, {
    from: env.FROM_EMAIL || 'Handyman Kanata <onboarding@resend.dev>',
    to: env.OWNER_EMAIL.split(',').map((s) => s.trim()).filter(Boolean),
    reply_to: fields.email,
    subject: `Заявка с handymankanata — ${fields.name}${fields.service ? ` (${fields.service})` : ''}`,
    html: `<div style="font-family:system-ui,sans-serif;color:#262A28"><h2 style="color:#344E41">Заявка с handymankanata</h2><table>${rows}</table><p style="white-space:pre-wrap">${escapeHtml(fields.message)}</p></div>`,
    attachments: photos.map(({ name, bytes }) => ({ filename: name, content: Buffer.from(bytes).toString('base64') })),
  })
}

// Fixed text only: nothing the sender typed goes into this email, so the form
// cannot be used to send someone else a message of an attacker's choosing.
async function sendAcknowledgement(fields, env) {
  if (!env.RESEND_API_KEY || !env.ACK_FROM_EMAIL) return
  try {
    await resend(env, {
      from: env.ACK_FROM_EMAIL,
      to: [fields.email],
      ...(env.ACK_REPLY_TO && { reply_to: env.ACK_REPLY_TO }),
      subject: 'Your request has been received — Handyman Kanata',
      text: [
        'Hello,',
        '',
        'Thank you for getting in touch with Handyman Kanata. Your service request has been received, and I will get back to you with a preliminary estimate.',
        '',
        'Please note that this is not a confirmed appointment yet. We will agree on the work, the price and the time first.',
        '',
        'If you did not send this request, you can ignore this email.',
        '',
        'Handyman Kanata',
        'https://handymankanata.ca',
      ].join('\n'),
    })
  } catch (error) {
    console.error('acknowledgement failed:', error)
  }
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || ''
    const allowed = allowedOrigins(env).includes(origin)
    const cors = {
      'Access-Control-Allow-Origin': allowed ? origin : 'null',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Max-Age': '86400',
      Vary: 'Origin',
    }

    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors })
    if (new URL(request.url).pathname !== '/request') return json(404, { error: 'Not found' }, cors)
    if (request.method !== 'POST') return json(405, { error: 'Method not allowed' }, cors)
    if (!allowed) return json(403, { error: 'Origin not allowed' }, cors)

    const type = request.headers.get('Content-Type') || ''
    if (!type.startsWith('multipart/form-data')) return json(415, { error: 'Expected form data' }, cors)
    if (Number(request.headers.get('Content-Length') || 0) > MAX_BODY_BYTES) return json(413, { error: 'Payload too large' }, cors)
    const body = await request.arrayBuffer()
    if (body.byteLength > MAX_BODY_BYTES) return json(413, { error: 'Payload too large' }, cors)

    let form
    try {
      form = await new Response(body, { headers: { 'Content-Type': type } }).formData()
    } catch {
      return json(400, { error: 'Invalid form data' }, cors)
    }

    // Honeypot: answer as if it worked, so a bot learns nothing.
    if (form.get('company')) return json(200, { ok: true }, cors)

    const { fields, error } = readFields(form)
    if (error) return json(400, { error }, cors)
    const { photos, error: photoError } = await readPhotos(form)
    if (photoError) return json(400, { error: photoError }, cors)
    if (!(await isHuman(form.get('turnstile'), request, env))) return json(403, { error: 'Verification failed' }, cors)

    const results = await Promise.allSettled([sendTelegram(fields, photos, env), sendOwnerEmail(fields, photos, env)])
    for (const r of results) if (r.status === 'rejected') console.error(String(r.reason))
    if (!results.some((r) => r.status === 'fulfilled')) return json(502, { error: 'Could not deliver the request' }, cors)

    await sendAcknowledgement(fields, env)
    return json(200, { ok: true }, cors)
  },
}
