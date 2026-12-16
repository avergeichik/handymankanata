import site from '../content/site.json'
import actionsFile from '../content/actions.json'
import projectsFile from '../content/projects.json'
import reviewsFile from '../content/reviews.json'

const load = (files) =>
  Object.entries(files)
    .map(([path, data]) => ({ slug: path.split('/').pop().replace('.json', ''), ...data }))
    .filter((item) => item.published !== false)
    .sort((a, b) => (a.order ?? 99) - (b.order ?? 99))

// Every service page. A page with a `parent` is a sub-page of that category:
// it is linked from the category and the footer, but is not a category itself.
export const servicePages = load(import.meta.glob('../content/services/*.json', { eager: true, import: 'default' }))
export const services = servicePages.filter((s) => !s.parent)
export const subServices = servicePages.filter((s) => s.parent)
export const areaPages = load(import.meta.glob('../content/areas/*.json', { eager: true, import: 'default' }))
export const actions = actionsFile.items
export const projects = projectsFile.items ?? []
export const reviews = reviewsFile.items ?? []
export { site }

// Sections that stay off the page, and out of the menu, until they have content.
export const showWork = projects.length > 0
export const showReviews = reviews.length > 0 || Boolean(site.googleReviewUrl || site.googleProfileUrl)

export const BASE = import.meta.env.BASE_URL
export const ORIGIN = 'https://handymankanata.ca'

/** An internal link, e.g. href('/services/') or href('/#book'). */
export const href = (path) => BASE + path.replace(/^\//, '')

/** A file from public/. Full URLs are passed through. */
export const asset = (path) => (/^https?:/.test(path) ? path : href(path))

export const telHref = (phone) => `tel:${phone.replace(/[^\d+]/g, '')}`
export const smsHref = (phone) => `sms:${phone.replace(/[^\d+]/g, '')}`
