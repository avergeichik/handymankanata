import '@fontsource-variable/inter'
import '@fontsource-variable/fraunces'
import '@fontsource-variable/fraunces/wght-italic.css'
import './index.css'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App, { route } from './App'
import { BASE, ORIGIN, site } from './content'
import { initAnalytics } from './analytics'

if (typeof window !== 'undefined') {
  initAnalytics()
  const path = location.pathname.startsWith(BASE) ? location.pathname.slice(BASE.length - 1) : location.pathname
  const root = document.getElementById('root')
  if (root.firstElementChild) hydrateRoot(root, <App path={path} />)
  else {
    document.title = route(path).title
    createRoot(root).render(<App path={path} />)
  }
}

export async function prerender({ url }) {
  const { renderToString } = await import('react-dom/server')
  const r = route(url)
  const canonical = ORIGIN + r.path
  // Link previews get a JPEG made by scripts/postbuild.mjs: not every messenger shows WebP.
  const preview = (r.image || site.hero.photo).split('/').pop().replace(/\.\w+$/, '')
  const meta = (props) => ({ type: 'meta', props })
  const elements = [
    meta({ name: 'description', content: r.description }),
    meta({ property: 'og:type', content: 'website' }),
    meta({ property: 'og:title', content: r.title }),
    meta({ property: 'og:description', content: r.description }),
    meta({ property: 'og:url', content: canonical }),
    meta({ property: 'og:image', content: `${ORIGIN}/og/${preview}.jpg` }),
    meta({ property: 'og:image:width', content: '1200' }),
    meta({ property: 'og:image:height', content: '630' }),
    meta({ name: 'twitter:card', content: 'summary_large_image' }),
  ]
  // Keep the 404 page and the github.io preview out of search results.
  if (r.notFound || r.noindex || BASE !== '/') elements.push(meta({ name: 'robots', content: 'noindex' }))
  if (!r.notFound) elements.push({ type: 'link', props: { rel: 'canonical', href: canonical } })
  if (r.ld.length) {
    elements.push({
      type: 'script',
      props: { type: 'application/ld+json' },
      children: JSON.stringify({ '@context': 'https://schema.org', '@graph': r.ld }).replace(/</g, '\\u003c'),
    })
  }

  return {
    html: renderToString(<App path={url} />),
    head: { lang: 'en-CA', title: r.title, elements: new Set(elements) },
  }
}
