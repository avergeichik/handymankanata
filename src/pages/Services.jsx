import { useEffect, useState } from 'react'
import { Icon, SectionHead } from '../components/ui'
import { actions, asset, href, services, site } from '../content'

function Cta() {
  return (
    <section className="container-x pb-20 sm:pb-28">
      <div className="reveal rounded-[40px] bg-inverse-surface px-7 py-14 text-center text-inverse-on-surface sm:px-12 sm:py-20">
        <h2 className="text-3xl font-medium sm:text-5xl">{site.todo.headline}</h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-inverse-on-surface/75">Send one request for everything that has been waiting, and we’ll plan a single visit.</p>
        <a href={href('/#book')} className="btn mt-9 min-h-14 bg-[#F7F6F2] px-8 text-[#262A28]">
          Book a Service <Icon name="arrow_forward" className="size-5" />
        </a>
      </div>
    </section>
  )
}

export function ServicesIndex() {
  const [filter, setFilter] = useState(null)

  useEffect(() => {
    const id = new URLSearchParams(location.search).get('do')
    if (actions.some((a) => a.id === id)) setFilter(id)
  }, [])

  const choose = (id) => {
    setFilter(id)
    history.replaceState(null, '', id ? `?do=${id}` : location.pathname)
  }
  const shown = filter ? services.filter((s) => s.actions?.includes(filter)) : services

  return (
    <>
      <section className="container-x pb-20 pt-16 sm:pt-20">
        <p className="eyebrow">Services</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-medium leading-[1.05] tracking-tight sm:text-6xl">Home repairs, installations and maintenance.</h1>
        <p className="lead mt-6 max-w-2xl">Pick what you want done, or browse everything. If you can’t find your job here, describe it anyway.</p>
        <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter services">
          <button type="button" className="chip" aria-pressed={!filter} onClick={() => choose(null)}>All</button>
          {actions.map((a) => (
            <button key={a.id} type="button" className="chip" aria-pressed={filter === a.id} onClick={() => choose(a.id)}>
              <Icon name={a.icon} className="size-5" />
              {a.label}
            </button>
          ))}
        </div>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((s) => (
            <li key={s.slug}>
              <a href={href(`/services/${s.slug}/`)} className="card card-link group flex h-full flex-col p-3">
                <span className="block overflow-hidden rounded-3xl">
                  <img src={asset(s.photo)} alt="" loading="lazy" className="aspect-[3/2] w-full object-cover transition-transform duration-700 ease-emphasized group-hover:scale-105" />
                </span>
                <span className="flex flex-1 flex-col p-4">
                  <span className="font-display text-2xl font-medium">{s.title}</span>
                  <span className="mt-2 flex-1 text-on-surface-variant">{s.short}</span>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                    See the jobs <Icon name="arrow_forward" className="size-5 transition-transform duration-500 ease-emphasized group-hover:translate-x-1" />
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
      <Cta />
    </>
  )
}

export function ServicePage({ service: s }) {
  const others = services.filter((x) => x.slug !== s.slug).slice(0, 8)
  return (
    <>
      <section className="container-x pb-20 pt-12 sm:pt-16">
        <nav aria-label="Breadcrumb" className="text-sm text-on-surface-variant">
          <a className="hover:underline" href={href('/')}>Home</a> <span aria-hidden="true">/</span>{' '}
          <a className="hover:underline" href={href('/services/')}>Services</a>
        </nav>
        <div className="mt-6 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h1 className="text-4xl font-medium leading-[1.05] tracking-tight sm:text-6xl">{s.title}</h1>
            <p className="lead mt-6 sm:text-xl">{s.intro}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href={href(`/?service=${s.slug}#book`)} className="btn btn-filled min-h-14 px-8">
                Book a Service <Icon name="arrow_forward" className="size-5" />
              </a>
              <a href={href('/services/')} className="btn btn-outlined min-h-14 px-8">All services</a>
            </div>
          </div>
          <img src={asset(s.photo)} alt={s.title} fetchpriority="high" className="aspect-[4/3] w-full rounded-[2.5rem] rounded-tr-[8rem] object-cover shadow-2xl shadow-primary/10" />
        </div>
      </section>

      <section className="section bg-surface-container">
        <div className="container-x">
          <SectionHead eyebrow="Examples" title="Jobs I can help with" text="Not on the list? Send it anyway — if it isn’t for me, I’ll tell you." />
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {s.tasks.map((t) => (
              <li key={t} className="flex items-start gap-3 rounded-3xl bg-surface-low p-5">
                <Icon name="check_circle" className="size-6 text-primary" />
                <span className="font-medium">{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <h2 className="text-3xl font-medium">More ways I can help</h2>
          <ul className="mt-7 flex flex-wrap gap-2">
            {others.map((o) => (
              <li key={o.slug}>
                <a className="chip" href={href(`/services/${o.slug}/`)}>{o.title}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Cta />
    </>
  )
}
