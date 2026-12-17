import Layout from './components/Layout'
import Home from './pages/Home'
import { AreaPage, AreasIndex } from './pages/Areas'
import { NotFound, Privacy } from './pages/Other'
import { ServicePage, ServicesIndex } from './pages/Services'
import { ORIGIN, areaPages, servicePages, site } from './content'

const business = {
  '@type': 'HomeAndConstructionBusiness',
  '@id': `${ORIGIN}/#business`,
  name: site.brand,
  url: `${ORIGIN}/`,
  image: `${ORIGIN}${site.hero.photo}`,
  description: site.hero.text,
  areaServed: site.areas.map((name) => ({ '@type': 'Place', name: `${name}, Ontario` })),
  ...(site.phone && { telephone: site.phone }),
  ...(site.email && { email: site.email }),
  ...(site.googleProfileUrl && { sameAs: [site.googleProfileUrl] }),
}

/** What to render at a path (without the base), plus its <head> data. */
export function route(rawPath) {
  const path = `/${rawPath.replace(/index\.html$/, '').replace(/^\/+|\/+$/g, '')}/`.replace('//', '/')
  const [, section, slug] = path.split('/')

  if (path === '/') {
    return {
      path, page: <Home />, home: true,
      title: `${site.brand} — Small Home Repairs, Mounting & Assembly in Kanata and Ottawa`,
      description: 'Owner-operated handyman for Kanata, Stittsville, Carp and West Ottawa. Home repairs, TV mounting, furniture assembly, doors, decks and household to-do lists.',
      ld: [business, {
        '@type': 'FAQPage',
        mainEntity: site.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      }],
    }
  }
  if (path === '/services/') {
    return {
      path, page: <ServicesIndex />,
      title: `Handyman Services in Kanata & Ottawa | ${site.brand}`,
      description: 'All handyman services: interior and exterior repairs, mounting, furniture assembly, doors and windows, moving and removal, home maintenance.',
      ld: [business],
    }
  }
  if (path === '/areas/') {
    return {
      path, page: <AreasIndex />,
      title: `Service Areas: Kanata, Stittsville, Carp, Nepean | ${site.brand}`,
      description: 'Where I work: Ottawa, Kanata, Kanata Lakes, Morgan’s Grant, Stittsville, Carp, Dunrobin, West Ottawa and Nepean.',
      ld: [business],
    }
  }
  if (path === '/privacy/') {
    return { path, page: <Privacy />, title: `Privacy policy | ${site.brand}`, description: `How ${site.brand} handles the information you send through this website.`, ld: [], noindex: true }
  }

  const service = section === 'services' && servicePages.find((s) => s.slug === slug)
  if (service && path === `/services/${slug}/`) {
    return {
      path, page: <ServicePage service={service} />,
      title: `${service.seoTitle || service.title} | ${site.brand}`,
      description: service.seoDescription || service.short,
      image: service.photo,
      ld: [
        { '@type': 'Service', name: service.title, description: service.intro, serviceType: service.title, provider: business },
        ...(service.faq?.length ? [{
          '@type': 'FAQPage',
          mainEntity: service.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        }] : []),
      ],
    }
  }
  const area = section === 'areas' && areaPages.find((a) => a.slug === slug)
  if (area && path === `/areas/${slug}/`) {
    return {
      path, page: <AreaPage area={area} />,
      title: `${area.seoTitle} | ${site.brand}`,
      description: area.seoDescription,
      ld: [{ ...business, areaServed: { '@type': 'Place', name: `${area.name}, Ontario` } }],
    }
  }

  return { path, page: <NotFound />, title: `Page not found | ${site.brand}`, description: 'This page does not exist.', ld: [], notFound: true }
}

export default function App({ path }) {
  const r = route(path)
  return <Layout home={r.home}>{r.page}</Layout>
}
