import { href, site } from '../content'

const sections = [
  ['What I collect', 'When you send a service request: your name, phone number, email address, the address or postal code if you give one, the description of the work, your preferred date and any photos you attach. Photos are re-encoded in your browser before they are sent, which removes the location data a phone usually embeds in them.'],
  ['Why', 'To answer your request, prepare an estimate, arrange the visit and do the work. Your details are not sold, rented or used for unrelated marketing.'],
  ['Who processes it', 'This website is hosted by GitHub Pages. Requests are passed through Cloudflare and delivered by email and messaging providers to me. If the form shows a “verify you are human” check, it is provided by Cloudflare Turnstile. These providers may process data outside Canada.'],
  ['Analytics', 'The site may use Google Analytics 4 to count visits and see which pages and buttons are useful. Google sets cookies for this. The content of your request is not sent to Google Analytics.'],
  ['How long it is kept', 'Requests are kept for as long as needed to handle the job and to meet record-keeping obligations, then deleted.'],
  ['Client privacy', 'I don’t publish photos of your home, your name or your address without your permission.'],
]

export function Privacy() {
  return (
    <section className="container-x max-w-3xl pb-20 pt-16 sm:pb-28 sm:pt-20">
      <p className="eyebrow">Privacy</p>
      <h1 className="mt-4 text-4xl font-medium tracking-tight sm:text-5xl">Privacy policy</h1>
      <p className="lead mt-6">This explains what happens to the information you share with {site.brand} through this website.</p>
      {sections.map(([title, text]) => (
        <div key={title} className="mt-10">
          <h2 className="text-2xl font-medium">{title}</h2>
          <p className="mt-3 leading-relaxed text-on-surface-variant">{text}</p>
        </div>
      ))}
      <div className="mt-10">
        <h2 className="text-2xl font-medium">Your choices</h2>
        <p className="mt-3 leading-relaxed text-on-surface-variant">
          You can ask to see, correct or delete the information I hold about you, as provided by Canada’s PIPEDA.{' '}
          {site.email ? (
            <>Write to <a className="text-primary underline" href={`mailto:${site.email}`}>{site.email}</a>.</>
          ) : (
            <>Send the request through the <a className="text-primary underline" href={href('/#contact')}>contact form</a>.</>
          )}
        </p>
      </div>
    </section>
  )
}

export function NotFound() {
  return (
    <section className="container-x flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="font-display text-8xl font-light text-accent">404</p>
      <h1 className="mt-6 text-4xl font-medium">This page came loose.</h1>
      <p className="lead mt-4">I can fix most things. Let’s start with getting you back.</p>
      <a href={href('/')} className="btn btn-filled mt-9">Back to the home page</a>
    </section>
  )
}
