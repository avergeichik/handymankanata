import { Icon } from '../components/ui'
import { areaPages, href, services, site } from '../content'

export function AreasIndex() {
  return (
    <section className="container-x pb-20 pt-16 sm:pb-28 sm:pt-20">
      <p className="eyebrow">Service areas</p>
      <h1 className="mt-4 max-w-3xl text-4xl font-medium leading-[1.05] tracking-tight sm:text-6xl">Handyman services across West Ottawa.</h1>
      <p className="lead mt-6 max-w-2xl">I work from Carp and Dunrobin to Nepean, with Kanata and Stittsville at the centre of it.</p>
      <ul className="mt-10 flex flex-wrap gap-2">
        {site.areas.map((name) => (
          <li key={name} className="inline-flex items-center gap-2 rounded-full bg-secondary-container px-4 py-2 text-sm font-medium text-on-secondary-container">
            <Icon name="location_on" className="size-5" />
            {name}
          </li>
        ))}
      </ul>
      <ul className="mt-12 grid gap-5 sm:grid-cols-2">
        {areaPages.map((a) => (
          <li key={a.slug}>
            <a href={href(`/areas/${a.slug}/`)} className="card card-link group flex h-full flex-col p-8">
              <span className="font-display text-3xl font-medium">{a.name}</span>
              <span className="mt-3 flex-1 text-on-surface-variant">{a.seoDescription}</span>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                Handyman in {a.name} <Icon name="arrow_forward" className="size-5 transition-transform duration-500 ease-emphasized group-hover:translate-x-1" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function AreaPage({ area: a }) {
  return (
    <>
      <section className="container-x pb-16 pt-12 sm:pt-16">
        <nav aria-label="Breadcrumb" className="text-sm text-on-surface-variant">
          <a className="hover:underline" href={href('/')}>Home</a> <span aria-hidden="true">/</span>{' '}
          <a className="hover:underline" href={href('/areas/')}>Service areas</a>
        </nav>
        <div className="mt-6 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div>
            <h1 className="text-4xl font-medium leading-[1.05] tracking-tight sm:text-6xl">{a.headline}</h1>
            <p className="lead mt-7">{a.intro}</p>
            <p className="lead mt-5">{a.body}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href={href('/#book')} className="btn btn-filled min-h-14 px-8">
                Book a Service <Icon name="arrow_forward" className="size-5" />
              </a>
              <a href={href('/services/')} className="btn btn-outlined min-h-14 px-8">Explore Services</a>
            </div>
          </div>
          <aside className="self-start rounded-[32px] rounded-tr-[6rem] bg-inverse-surface p-8 text-inverse-on-surface sm:p-10">
            <h2 className="text-2xl font-medium">Often requested in {a.name}</h2>
            <ul className="mt-7 grid gap-4">
              {a.jobs.map((j) => (
                <li key={j} className="flex items-start gap-3">
                  <Icon name="check_circle" className="size-6 text-accent" />
                  <span>{j}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
      <section className="section bg-surface-container">
        <div className="container-x">
          <h2 className="h-section">Services in {a.name}</h2>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <li key={s.slug}>
                <a href={href(`/services/${s.slug}/`)} className="card card-link block h-full p-6">
                  <span className="font-display text-xl font-medium">{s.title}</span>
                  <span className="mt-2 block text-sm text-on-surface-variant">{s.short}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
