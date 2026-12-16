import { useState } from 'react'
import BookingForm from '../components/BookingForm'
import Work from '../components/Work'
import { Icon, SectionHead } from '../components/ui'
import { actions, areaPages, asset, href, reviews, services, site, smsHref, telHref } from '../content'

function Hero() {
  const h = site.hero
  return (
    <section className="container-x pb-10 pt-12 sm:pt-16 lg:pb-16 lg:pt-20">
      <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-secondary-container px-4 py-2 text-sm font-medium text-on-secondary-container">
            <span className="size-2 rounded-full bg-primary" />
            {h.eyebrow}
          </p>
          <h1 className="mt-7 text-5xl font-medium leading-[1.02] tracking-tight sm:text-6xl xl:text-7xl">
            {h.title} <em className="font-normal text-primary">{h.titleAccent}</em>
          </h1>
          <p className="lead mt-7 max-w-xl sm:text-xl">{h.text}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#book" className="btn btn-filled min-h-14 px-8">
              Book a Service <Icon name="arrow_forward" className="size-5" />
            </a>
            <a href={href('/services/')} className="btn btn-outlined min-h-14 px-8">
              Explore Services
            </a>
          </div>
          <p className="mt-8 flex items-start gap-2 text-sm text-on-surface-variant">
            <Icon name="location_on" className="size-5 text-accent" />
            {h.serving}
          </p>
        </div>
        <div className="relative">
          <div className="absolute -right-6 -top-6 size-40 rounded-full bg-primary-container blur-2xl" />
          <img src={asset(h.photo)} alt="Bright, elegant living room in a well-kept home" width="1024" height="694" fetchpriority="high" className="relative aspect-[4/5] w-full rounded-[2.5rem] rounded-tr-[9rem] object-cover shadow-2xl shadow-primary/15 sm:aspect-[4/3] lg:aspect-[4/5] lg:rounded-tr-[12rem]" />
          <div className="float absolute -bottom-5 left-3 flex items-center gap-3 rounded-3xl bg-surface-low/90 p-3 pr-5 shadow-xl ring-1 ring-outline-variant/50 backdrop-blur-xl sm:-left-6">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-primary text-on-primary">
              <Icon name="check_circle" className="size-7" />
            </span>
            <span className="text-sm leading-tight">
              <span className="block font-semibold">One visit, whole list</span>
              <span className="text-on-surface-variant">Bundle your small jobs</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

function Trust() {
  if (!site.trust?.length) return null
  return (
    <section aria-label="Why work with me" className="container-x py-10">
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {site.trust.map((t, i) => (
          <li key={t.title} className="reveal rounded-[28px] bg-surface-container p-5 sm:p-6" style={{ '--delay': `${i * 80}ms` }}>
            <p className="font-display text-xl font-medium text-primary sm:text-2xl">{t.title}</p>
            <p className="mt-1 text-sm text-on-surface-variant">{t.text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Services() {
  return (
    <section id="services" className="section">
      <div className="container-x">
        <SectionHead eyebrow="Services" title="What can I take off your list?" text="You don’t need to know what the job is called. Start with what you want done." />
        <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {actions.map((a, i) => (
            <li key={a.id} className="reveal" style={{ '--delay': `${(i % 3) * 80}ms` }}>
              <a href={href(`/services/?do=${a.id}`)} className="card card-link group flex h-full flex-col p-5 sm:p-7">
                <span className="flex items-start justify-between">
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-primary-container text-on-primary-container transition-all duration-500 ease-emphasized group-hover:rounded-full group-hover:bg-primary group-hover:text-on-primary sm:size-14">
                    <Icon name={a.icon} className="size-7 sm:size-8" />
                  </span>
                  <Icon name="arrow_forward" className="hidden size-6 text-outline transition-transform duration-500 ease-emphasized group-hover:translate-x-1 group-hover:text-primary sm:inline-block" />
                </span>
                <span className="mt-6 font-display text-xl font-medium sm:mt-10 sm:text-2xl">{a.label}</span>
                <span className="mt-1.5 text-sm text-on-surface-variant">{a.text}</span>
              </a>
            </li>
          ))}
        </ul>

        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <li key={s.slug} className="reveal" style={{ '--delay': `${(i % 4) * 80}ms` }}>
              <a href={href(`/services/${s.slug}/`)} className="group relative block aspect-[16/10] overflow-hidden rounded-[28px] sm:aspect-[4/5]">
                <img src={asset(s.photo)} alt="" loading="lazy" className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-emphasized group-hover:scale-105" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-white">
                  <span className="font-display text-xl font-medium leading-tight">{s.title}</span>
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/20 backdrop-blur transition-colors group-hover:bg-white group-hover:text-[#262A28]">
                    <Icon name="arrow_forward" className="size-5" />
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function About() {
  const a = site.about
  return (
    <section id="about" className="section bg-secondary-container/45">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="reveal mx-auto w-full max-w-sm lg:max-w-none">
          {site.portrait ? (
            <img src={asset(site.portrait)} alt={site.ownerName || 'The owner'} loading="lazy" className="aspect-[4/5] w-full rounded-t-full rounded-b-[2.5rem] object-cover" />
          ) : (
            <div className="relative flex aspect-[4/5] w-full flex-col items-center justify-center overflow-hidden rounded-t-full rounded-b-[2.5rem] bg-primary text-on-primary">
              <div className="absolute inset-x-8 bottom-8 top-8 rounded-t-full rounded-b-3xl border border-on-primary/20" />
              <Icon name="handyman" className="size-28 opacity-90" />
              <p className="mt-8 font-display text-3xl">15+ years</p>
              <p className="mt-1 text-sm uppercase tracking-[0.2em] opacity-70">of craft</p>
            </div>
          )}
        </div>
        <div className="reveal">
          <p className="eyebrow">About me{site.ownerName ? ` — ${site.ownerName}` : ''}</p>
          <h2 className="h-section mt-4">{a.headline}</h2>
          {a.paragraphs.map((p) => (
            <p key={p} className="lead mt-5">{p}</p>
          ))}
          <ul className="mt-8 flex flex-wrap gap-2">
            {a.values.map((v) => (
              <li key={v} className="inline-flex items-center gap-2 rounded-full bg-surface-low px-4 py-2 text-sm font-medium">
                <Icon name="check_circle" className="size-5 text-primary" />
                {v}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Steps() {
  return (
    <section className="section">
      <div className="container-x">
        <SectionHead center eyebrow="How it works" title="Three steps, no runaround." />
        <ol className="mt-14 grid gap-4 md:grid-cols-3">
          {site.steps.map((s, i) => (
            <li key={s.title} className="reveal card p-8" style={{ '--delay': `${i * 120}ms` }}>
              <span className="font-display text-6xl font-light text-accent">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-8 text-2xl font-medium">{s.title}</h3>
              <p className="mt-3 text-on-surface-variant">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function TodoList({ onSend }) {
  const [picked, setPicked] = useState([])
  const [custom, setCustom] = useState([])
  const [draft, setDraft] = useState('')

  const toggle = (item) => setPicked((p) => (p.includes(item) ? p.filter((x) => x !== item) : [...p, item]))
  const add = (e) => {
    e.preventDefault()
    const item = draft.trim()
    if (!item) return
    if (!custom.includes(item) && !site.todo.suggestions.includes(item)) setCustom([...custom, item])
    setPicked((p) => (p.includes(item) ? p : [...p, item]))
    setDraft('')
  }

  return (
    <section id="todo" className="px-3 sm:px-5">
      <div className="rounded-[40px] bg-inverse-surface py-16 text-inverse-on-surface sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div className="reveal">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Home to-do list</p>
            <h2 className="h-section mt-4">{site.todo.headline}</h2>
            <p className="mt-5 text-lg leading-relaxed text-inverse-on-surface/75">{site.todo.text}</p>
          </div>
          <div className="reveal">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Common jobs">
              {[...site.todo.suggestions, ...custom].map((item) => {
                const on = picked.includes(item)
                return (
                  <button key={item} type="button" aria-pressed={on} onClick={() => toggle(item)} className={`inline-flex min-h-11 items-center gap-2 border px-4 text-left text-sm font-medium transition-all duration-300 ease-emphasized ${on ? 'rounded-full border-transparent bg-[#D8C8B4] text-[#262A28]' : 'rounded-xl border-inverse-on-surface/25 hover:bg-inverse-on-surface/10'}`}>
                    <Icon name={on ? 'check_circle' : 'add'} className="size-5" />
                    {item}
                  </button>
                )
              })}
            </div>
            <form onSubmit={add} className="mt-5 flex gap-2">
              <input value={draft} onChange={(e) => setDraft(e.target.value)} maxLength={120} aria-label="Add your own job" placeholder="Something else? Type it here" className="h-12 min-w-0 flex-1 rounded-full border border-inverse-on-surface/25 bg-transparent px-5 text-base outline-none placeholder:text-inverse-on-surface/55 focus:border-inverse-on-surface" />
              <button type="submit" className="btn border border-inverse-on-surface/25">Add</button>
            </form>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button type="button" className="btn min-h-14 bg-[#F7F6F2] px-8 text-[#262A28]" disabled={!picked.length} onClick={() => onSend(picked)}>
                Send my list <Icon name="arrow_forward" className="size-5" />
              </button>
              <p aria-live="polite" className="text-sm text-inverse-on-surface/70">
                {picked.length ? `${picked.length} ${picked.length === 1 ? 'job' : 'jobs'} selected` : 'Pick at least one job'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Reviews() {
  return (
    <section id="reviews" className="section !pt-0">
      <div className="container-x">
        <SectionHead eyebrow="Reviews" title="In my clients’ words." />
        {reviews.length ? (
          <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((r) => (
              <li key={r.name + r.text} className="reveal card flex flex-col p-7">
                {r.rating > 0 && (
                  <span className="flex text-accent" role="img" aria-label={`${r.rating} out of 5 stars`}>
                    {Array.from({ length: Math.min(5, r.rating) }, (_, i) => <Icon key={i} name="star" className="size-5" />)}
                  </span>
                )}
                <blockquote className="mt-4 flex-1 leading-relaxed">{r.text}</blockquote>
                <p className="mt-6 text-sm font-semibold">{r.name}</p>
                <p className="text-xs text-on-surface-variant">Google review</p>
              </li>
            ))}
          </ul>
        ) : (
          <div className="reveal card mt-12 flex flex-col items-start gap-6 p-8 sm:flex-row sm:items-center sm:p-10">
            <span className="flex size-16 items-center justify-center rounded-3xl bg-secondary-container text-on-secondary-container">
              <Icon name="reviews" className="size-8" />
            </span>
            <div>
              <h3 className="text-2xl font-medium">No borrowed praise.</h3>
              <p className="mt-2 max-w-xl text-on-surface-variant">
                Only genuine, verifiable Google reviews will appear here, as clients leave them.
              </p>
            </div>
          </div>
        )}
        {(site.googleReviewUrl || site.googleProfileUrl) && (
          <div className="mt-8 flex flex-wrap gap-3">
            {site.googleReviewUrl && <a className="btn btn-tonal" href={site.googleReviewUrl} target="_blank" rel="noopener">Leave a review</a>}
            {site.googleProfileUrl && <a className="btn btn-outlined" href={site.googleProfileUrl} target="_blank" rel="noopener">See us on Google</a>}
          </div>
        )}
      </div>
    </section>
  )
}

function Areas() {
  const names = [...site.areas, ...site.areas]
  return (
    <section id="areas" className="bg-surface-container py-20 sm:py-24">
      <div className="container-x">
        <SectionHead center eyebrow="Service areas" title="Close to home." text="Based around Kanata and working across West Ottawa. Not sure if you’re in range? Just ask." />
      </div>
      <div className="marquee-wrap mt-12 overflow-hidden" aria-hidden="true">
        <div className="marquee flex w-max">
          {names.map((n, i) => (
            <span key={i} className="flex items-center gap-8 pr-8 font-display text-4xl text-on-surface/80 sm:text-6xl">
              {n}
              <span className="size-3 rounded-full bg-accent" />
            </span>
          ))}
        </div>
      </div>
      <ul className="sr-only">
        {site.areas.map((a) => <li key={a}>{a}</li>)}
      </ul>
      <div className="container-x mt-12 flex flex-wrap justify-center gap-3">
        {areaPages.map((a) => (
          <a key={a.slug} href={href(`/areas/${a.slug}/`)} className="btn btn-sm bg-surface-low text-on-surface ring-1 ring-outline-variant">
            Handyman in {a.name} <Icon name="arrow_forward" className="size-4" />
          </a>
        ))}
      </div>
    </section>
  )
}

function Faq() {
  return (
    <section className="section">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <SectionHead eyebrow="FAQ" title="Good to know before you write." />
        <div className="grid gap-3">
          {site.faq.map((f) => (
            <details key={f.q} className="reveal group card overflow-hidden open:bg-surface-container">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 font-medium [&::-webkit-details-marker]:hidden">
                {f.q}
                <Icon name="add" className="size-6 text-primary transition-transform duration-300 ease-emphasized group-open:rotate-45" />
              </summary>
              <p className="px-6 pb-6 leading-relaxed text-on-surface-variant">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact({ message, setMessage }) {
  return (
    <section id="contact" className="pb-20 sm:pb-28">
      <div id="book" className="container-x grid scroll-mt-24 gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
        <div className="reveal lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">Contact & booking</p>
          <h2 className="h-section mt-4">Tell me what needs doing.</h2>
          <p className="lead mt-5">A sentence or two is enough. Add photos if you have them, and I’ll come back with a preliminary estimate.</p>
          <ul className="mt-8 grid gap-3">
            {site.phone && (
              <>
                <li><a className="flex items-center gap-3 font-medium" href={telHref(site.phone)}><span className="flex size-12 items-center justify-center rounded-2xl bg-primary-container text-on-primary-container"><Icon name="call" /></span>{site.phone}</a></li>
                <li><a className="flex items-center gap-3 font-medium" href={smsHref(site.phone)}><span className="flex size-12 items-center justify-center rounded-2xl bg-primary-container text-on-primary-container"><Icon name="sms" /></span>Send a text</a></li>
              </>
            )}
            {site.email && (
              <li><a className="flex items-center gap-3 break-all font-medium" href={`mailto:${site.email}`}><span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary-container text-on-primary-container"><Icon name="mail" /></span>{site.email}</a></li>
            )}
            <li className="flex items-center gap-3 text-on-surface-variant"><span className="flex size-12 items-center justify-center rounded-2xl bg-secondary-container text-on-secondary-container"><Icon name="location_on" /></span>Kanata, Stittsville, Carp & West Ottawa</li>
          </ul>
        </div>
        <div className="reveal">
          <BookingForm message={message} setMessage={setMessage} />
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  const [message, setMessage] = useState('')

  const sendList = (items) => {
    const list = `My to-do list:\n${items.map((i) => `• ${i}`).join('\n')}`
    setMessage((current) => (current.trim() && !current.startsWith('My to-do list:') ? `${current.trim()}\n\n${list}` : list))
    document.getElementById('book').scrollIntoView()
  }

  return (
    <>
      <Hero />
      <Trust />
      <Services />
      <About />
      <Steps />
      <TodoList onSend={sendList} />
      <Work />
      <Reviews />
      <Areas />
      <Faq />
      <Contact message={message} setMessage={setMessage} />
    </>
  )
}
