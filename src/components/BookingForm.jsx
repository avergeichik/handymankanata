import { useEffect, useRef, useState } from 'react'
import { track } from '../analytics'
import { href, servicePages, services, site, smsHref, telHref } from '../content'
import { Icon } from './ui'

const API = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')
const TURNSTILE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY
const MAX_PHOTOS = 6

/** Re-encodes a photo as a JPEG of at most 1600px: small to upload, and without the EXIF location. */
async function shrink(file) {
  const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' })
  const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(bitmap.width * scale)
  canvas.height = Math.round(bitmap.height * scale)
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = '#fff'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  bitmap.close()
  const blob = await new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('encode failed'))), 'image/jpeg', 0.8),
  )
  return { id: crypto.randomUUID(), blob, url: URL.createObjectURL(blob) }
}

function Turnstile({ onToken, resetKey }) {
  const box = useRef(null)
  useEffect(() => {
    let id
    const render = () => {
      id = window.turnstile.render(box.current, {
        sitekey: TURNSTILE_KEY,
        theme: document.documentElement.dataset.theme,
        callback: onToken,
        'expired-callback': () => onToken(''),
      })
    }
    let script
    if (window.turnstile) render()
    else {
      script = document.createElement('script')
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
      script.async = true
      script.addEventListener('load', render)
      document.head.appendChild(script)
    }
    return () => {
      script?.removeEventListener('load', render)
      if (id !== undefined) window.turnstile?.remove(id)
    }
  }, [onToken, resetKey])
  return <div ref={box} />
}

const empty = { name: '', phone: '', email: '', address: '', service: '', message: '', date: '', company: '' }

export default function BookingForm({ message, setMessage }) {
  const [form, setForm] = useState(empty)
  const [photos, setPhotos] = useState([])
  const [photoError, setPhotoError] = useState('')
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')
  const [token, setToken] = useState('')
  const [attempt, setAttempt] = useState(0)
  const [today, setToday] = useState()

  useEffect(() => {
    const d = new Date()
    setToday(new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10))
    const slug = new URLSearchParams(location.search).get('service')
    const page = servicePages.find((s) => s.slug === slug)
    const match = services.find((s) => s.slug === (page?.parent || slug))
    if (match) setForm((f) => ({ ...f, service: match.title }))
  }, [])

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  async function addPhotos(e) {
    const files = [...e.target.files]
    e.target.value = ''
    setPhotoError('')
    const room = MAX_PHOTOS - photos.length
    if (files.length > room) setPhotoError(`You can attach up to ${MAX_PHOTOS} photos.`)
    const added = []
    for (const file of files.slice(0, room)) {
      try {
        added.push(await shrink(file))
      } catch {
        setPhotoError(`“${file.name}” could not be read as a photo. JPEG or PNG works best.`)
      }
    }
    setPhotos((current) => [...current, ...added].slice(0, MAX_PHOTOS))
  }

  function removePhoto(id) {
    setPhotos((current) =>
      current.filter((p) => {
        if (p.id === id) URL.revokeObjectURL(p.url)
        return p.id !== id
      }),
    )
  }

  async function submit(e) {
    e.preventDefault()
    setError('')
    if (!API) {
      setError('Online requests aren’t switched on yet. Please check back shortly.')
      return
    }
    if (TURNSTILE_KEY && !token) {
      setError('Please complete the quick “I’m human” check first.')
      return
    }

    const body = new FormData()
    for (const [key, value] of Object.entries({ ...form, message, turnstile: token })) body.append(key, value)
    photos.forEach((p, i) => body.append('photos', p.blob, `photo-${i + 1}.jpg`))

    setStatus('sending')
    try {
      const response = await fetch(`${API}/request`, { method: 'POST', body })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      track('generate_lead', { service: form.service || 'unspecified', photos: photos.length })
      photos.forEach((p) => URL.revokeObjectURL(p.url))
      setPhotos([])
      setStatus('sent')
    } catch {
      setStatus('idle')
      setToken('')
      setAttempt((n) => n + 1)
      setError(
        `Sorry, your request didn’t go through. Please try again${site.phone ? ` or call ${site.phone}` : site.email ? ` or email ${site.email}` : ''}.`,
      )
    }
  }

  if (status === 'sent') {
    return (
      <div role="status" className="card flex min-h-96 flex-col items-center justify-center p-10 text-center">
        <Icon name="check_circle" className="size-16 text-primary" />
        <h3 className="mt-6 text-3xl font-medium">Thank you — I’ve got it.</h3>
        <p className="lead mt-4 max-w-md">
          I’ll look at your request and get back to you with a preliminary estimate. Your appointment isn’t booked until we’ve agreed on a date and time.
        </p>
        <button
          type="button"
          className="btn btn-outlined mt-8"
          onClick={() => {
            setForm(empty)
            setMessage('')
            setToken('')
            setStatus('idle')
          }}
        >
          Send another request
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={submit} className="card grid gap-5 p-6 sm:grid-cols-2 sm:p-9">
      <div className="field">
        <input id="f-name" required maxLength={100} autoComplete="name" placeholder=" " value={form.name} onChange={set('name')} />
        <label htmlFor="f-name">Full name *</label>
      </div>
      <div className="field">
        <input id="f-phone" type="tel" required maxLength={40} autoComplete="tel" placeholder=" " value={form.phone} onChange={set('phone')} />
        <label htmlFor="f-phone">Phone number *</label>
      </div>
      <div className="field">
        <input id="f-email" type="email" required maxLength={150} autoComplete="email" placeholder=" " value={form.email} onChange={set('email')} />
        <label htmlFor="f-email">Email *</label>
      </div>
      <div className="field">
        <input id="f-address" maxLength={200} autoComplete="street-address" placeholder=" " value={form.address} onChange={set('address')} />
        <label htmlFor="f-address">Address or postal code</label>
      </div>
      <div className="field">
        <select id="f-service" value={form.service} onChange={set('service')}>
          <option value="">Not sure / several things</option>
          {services.map((s) => (
            <option key={s.slug}>{s.title}</option>
          ))}
        </select>
        <label htmlFor="f-service">Service category</label>
      </div>
      <div className="field">
        <input id="f-date" type="date" min={today} value={form.date} onChange={set('date')} />
        <label htmlFor="f-date">Preferred date</label>
      </div>
      <div className="field sm:col-span-2">
        <textarea id="f-message" required maxLength={3000} placeholder=" " value={message} onChange={(e) => setMessage(e.target.value)} />
        <label htmlFor="f-message">What needs doing? *</label>
      </div>

      <div className="sm:col-span-2">
        <div className="flex flex-wrap items-center gap-3">
          {photos.map((p, i) => (
            <div key={p.id} className="relative">
              <img src={p.url} alt={`Attached photo ${i + 1}`} className="size-20 rounded-2xl object-cover" />
              <button type="button" onClick={() => removePhoto(p.id)} aria-label={`Remove photo ${i + 1}`} className="absolute -right-2 -top-2 flex size-7 items-center justify-center rounded-full bg-inverse-surface text-inverse-on-surface">
                <Icon name="close" className="size-4" />
              </button>
            </div>
          ))}
          {photos.length < MAX_PHOTOS && (
            <label className="btn btn-tonal cursor-pointer focus-within:outline focus-within:outline-2 focus-within:outline-primary">
              <Icon name="add_a_photo" className="size-5" />
              {photos.length ? 'Add more' : 'Add photos'}
              <input type="file" accept="image/*" multiple className="sr-only" onChange={addPhotos} />
            </label>
          )}
        </div>
        <p className="mt-2 text-xs text-on-surface-variant">Optional, up to {MAX_PHOTOS}. A photo of the problem often saves a visit.</p>
        {photoError && <p role="alert" className="mt-2 text-sm text-error">{photoError}</p>}
      </div>

      {/* Honeypot: invisible to people, irresistible to bots. */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>
          Company
          <input tabIndex={-1} autoComplete="off" value={form.company} onChange={set('company')} />
        </label>
      </div>

      {API && TURNSTILE_KEY && (
        <div className="sm:col-span-2">
          <Turnstile onToken={setToken} resetKey={attempt} />
        </div>
      )}

      <div className="rounded-2xl bg-secondary-container/60 px-4 py-3 text-sm leading-relaxed text-on-secondary-container sm:col-span-2">
        This is a service request, not a confirmed appointment. We’ll agree on the work, the price and the time first. Your details are used only to answer you — see the{' '}
        <a href={href('/privacy/')} className="underline underline-offset-2">privacy policy</a>.
      </div>

      {error && <p role="alert" className="text-sm text-error sm:col-span-2">{error}</p>}

      <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
        <button type="submit" className="btn btn-filled w-full sm:w-auto" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send request'}
          <Icon name="arrow_forward" className="size-5" />
        </button>
        {site.phone && (
          <>
            <a href={telHref(site.phone)} className="btn btn-outlined flex-1 sm:flex-none"><Icon name="call" className="size-5" /> Call</a>
            <a href={smsHref(site.phone)} className="btn btn-outlined flex-1 sm:flex-none"><Icon name="sms" className="size-5" /> Text</a>
          </>
        )}
      </div>
    </form>
  )
}
