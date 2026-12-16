import { useEffect, useState } from 'react'
import { areaPages, href, services, showReviews, subServices, showWork, site, smsHref, telHref } from '../content'
import { Icon, Logo } from './ui'

const nav = [
  ['Home', '/'],
  ['Services', '/services/'],
  ['About Me', '/#about'],
  ...(showWork ? [['Our Work', '/#work']] : []),
  ...(showReviews ? [['Reviews', '/#reviews']] : []),
  ['Service Areas', '/areas/'],
  ['Contact', '/#contact'],
]

function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark'
    root.dataset.theme = next
    try {
      localStorage.setItem('theme', next)
    } catch {}
  }
  // Which icon shows is decided by CSS, so the prerendered HTML is right for both themes.
  return (
    <button type="button" className="icon-btn" onClick={toggle} aria-label="Switch between light and dark theme">
      <Icon name="dark_mode" className="size-6 [[data-theme=dark]_&]:hidden" />
      <Icon name="light_mode" className="hidden size-6 [[data-theme=dark]_&]:inline-block" />
    </button>
  )
}

function Header({ home }) {
  const [open, setOpen] = useState(false)
  const book = home ? '#book' : href('/#book')

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-5">
      <div className="mx-auto max-w-[88rem] rounded-[28px] bg-surface-low/85 shadow-sm ring-1 ring-outline-variant/50 backdrop-blur-xl">
        <div className="flex h-16 items-center justify-between gap-3 pl-3 pr-2">
          <Logo brand={site.brand} />
          <nav aria-label="Main" className="hidden items-center xl:flex">
            {nav.map(([label, path]) => (
              <a key={label} href={href(path)} className="rounded-full px-3 py-2 text-sm font-medium text-on-surface-variant transition-colors hover:bg-on-surface/5 hover:text-on-surface">
                {label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-1">
            <ThemeToggle />
            <a href={book} className="btn btn-filled btn-sm hidden sm:inline-flex">
              Book a Service
            </a>
            <button type="button" className="icon-btn xl:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? 'Close menu' : 'Open menu'}>
              <Icon name={open ? 'close' : 'menu'} />
            </button>
          </div>
        </div>
        {open && (
          <nav id="mobile-nav" aria-label="Main" className="grid gap-1 border-t border-outline-variant/50 p-3 xl:hidden">
            {nav.map(([label, path]) => (
              <a key={label} href={href(path)} onClick={() => setOpen(false)} className="rounded-2xl px-4 py-3 font-medium hover:bg-on-surface/5">
                {label}
              </a>
            ))}
            <a href={book} onClick={() => setOpen(false)} className="btn btn-filled mt-2">
              Book a Service
            </a>
          </nav>
        )}
      </div>
    </header>
  )
}

function Footer() {
  const link = 'text-inverse-on-surface/75 transition-colors hover:text-inverse-on-surface'
  return (
    <footer className="m-3 rounded-[32px] bg-inverse-surface text-inverse-on-surface sm:m-5">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1.2fr_0.8fr_1fr]">
        <div>
          <p className="font-display text-2xl font-medium">{site.brand}</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-inverse-on-surface/75">
            Your trusted handyman in Kanata. Owner-operated, serving all of West Ottawa.
          </p>
        </div>
        <div>
          <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-accent">Services</h3>
          <ul className="mt-5 grid gap-2.5 text-sm">
            {[...services, ...subServices].map((s) => (
              <li key={s.slug}><a className={link} href={href(`/services/${s.slug}/`)}>{s.title}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-accent">Areas</h3>
          <ul className="mt-5 grid gap-2.5 text-sm">
            {areaPages.map((a) => (
              <li key={a.slug}><a className={link} href={href(`/areas/${a.slug}/`)}>{a.name}</a></li>
            ))}
            <li><a className={link} href={href('/areas/')}>All areas</a></li>
          </ul>
        </div>
        <div>
          <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-accent">Contact</h3>
          <ul className="mt-5 grid gap-2.5 text-sm">
            {site.phone && <li><a className={link} href={telHref(site.phone)}>{site.phone}</a></li>}
            {site.phone && <li><a className={link} href={smsHref(site.phone)}>Text me</a></li>}
            {site.email && <li><a className={`${link} break-all`} href={`mailto:${site.email}`}>{site.email}</a></li>}
            <li><a className={link} href={href('/#book')}>Request a service</a></li>
            {site.googleProfileUrl && <li><a className={link} href={site.googleProfileUrl} target="_blank" rel="noopener">Google Business Profile</a></li>}
            <li><a className={link} href={href('/privacy/')}>Privacy policy</a></li>
          </ul>
        </div>
      </div>
      <div className="container-x border-t border-inverse-on-surface/15 py-6 pb-24 text-xs text-inverse-on-surface/60 md:pb-6">
        © {new Date().getFullYear()} {site.brand}{site.ownerName ? `. Owned and operated by ${site.ownerName}.` : '. Ottawa, Ontario.'}
      </div>
    </footer>
  )
}

/** Thumb-reach actions on phones. Call and Text appear once a number is set. */
function MobileBar({ home }) {
  return (
    <div className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-30 flex gap-2 rounded-full bg-surface-low/90 p-1.5 shadow-lg ring-1 ring-outline-variant/60 backdrop-blur-xl md:hidden">
      <a href={home ? '#book' : href('/#book')} className="btn btn-filled btn-sm min-h-12 flex-1">
        Book a Service
      </a>
      {site.phone && (
        <>
          <a href={telHref(site.phone)} className="btn btn-tonal size-12 !px-0" aria-label="Call">
            <Icon name="call" />
          </a>
          <a href={smsHref(site.phone)} className="btn btn-tonal size-12 !px-0" aria-label="Send a text message">
            <Icon name="sms" />
          </a>
        </>
      )}
    </div>
  )
}

export default function Layout({ home, children }) {
  useEffect(() => {
    const items = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting || e.boundingClientRect.top < 0) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        }
      },
      { rootMargin: '0px 0px -40px' },
    )
    items.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <>
      <a href="#main" className="sr-only z-50 rounded-full bg-primary px-5 py-3 text-on-primary focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <Header home={home} />
      <main id="main">{children}</main>
      <Footer />
      <MobileBar home={home} />
    </>
  )
}
