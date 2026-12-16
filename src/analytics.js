const ID = import.meta.env.VITE_GA_ID

/** Loads Google Analytics 4 — on the live domain only, so previews and localhost stay out of the numbers. */
export function initAnalytics() {
  if (!ID || !/(^|\.)handymankanata\.ca$/.test(location.hostname)) return

  window.dataLayer = window.dataLayer || []
  window.gtag = function () {
    window.dataLayer.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', ID)

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${ID}`
  document.head.appendChild(script)

  // Phone, SMS and booking-button clicks, wherever on the site they happen.
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a')
    if (!link) return
    const url = link.getAttribute('href') || ''
    if (url.startsWith('tel:')) track('phone_click')
    else if (url.startsWith('sms:')) track('sms_click')
    else if (url.includes('#book')) track('book_click')
  })
}

export function track(event, params = {}) {
  window.gtag?.('event', event, params)
}
