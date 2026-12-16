# Handyman Kanata

Website for an owner-operated handyman service in Kanata and West Ottawa.

- Live: https://avergeichik.github.io/handymankanata/ (later https://handymankanata.ca)
- Admin panel: https://app.pagescms.org, pick this repository

## Stack

Vite + React + Tailwind, every page prerendered to static HTML, deployed to
GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`. The
booking form posts to a Cloudflare Worker in `worker/`.

## Development

```bash
npm install
npm start          # dev server
npm run build      # production build into dist/
```

## Editing content

Everything the owner is likely to change is in `content/`, editable by hand or
through Pages CMS (configured in `.pages.yml`):

| What | Where |
|---|---|
| Brand, phone, email, portrait, home page text, FAQ | `content/site.json` |
| Service categories, one page each | `content/services/*.json` |
| Area landing pages | `content/areas/*.json` |
| Project gallery, incl. before/after sliders | `content/projects.json` |
| Reviews (real ones only) | `content/reviews.json` |
| Uploaded photos | `public/images/` |

A new file in `services/` or `areas/` becomes a new page, with its route and
sitemap entry. Empty `phone` / `email` hide the corresponding buttons. Large
photos are resized during the build.

## Build settings

Repository variables (Settings -> Secrets and variables -> Actions -> Variables).
The same names work in a local `.env`.

| Variable | |
|---|---|
| `VITE_BASE` | `/handymankanata/` on the github.io URL, `/` on the custom domain. While it is not `/`, pages are marked `noindex`. |
| `VITE_API_URL` | URL of the form worker, no trailing slash. Until set, the form says online requests aren't on yet. |
| `VITE_GA_ID` | GA4 measurement ID, `G-...`. Optional; loads on handymankanata.ca only. |
| `VITE_TURNSTILE_SITE_KEY` | Cloudflare Turnstile site key. Optional. |

## Switching on the booking form

From `worker/`:

```bash
npx wrangler login
npx wrangler deploy
# Telegram, email, or both:
npx wrangler secret put TELEGRAM_BOT_TOKEN
npx wrangler secret put TELEGRAM_CHAT_ID
npx wrangler secret put RESEND_API_KEY
npx wrangler secret put OWNER_EMAIL
```

Then set `VITE_API_URL` to the URL `wrangler deploy` printed and re-run the
deploy workflow.

- The automatic reply to customers needs handymankanata.ca verified in Resend
  and `ACK_FROM_EMAIL` filled in `wrangler.toml`.
- Turnstile needs both halves: `VITE_TURNSTILE_SITE_KEY` here and
  `wrangler secret put TURNSTILE_SECRET` on the worker. Set the site key and
  redeploy the site first, then the secret.
- Without a verified domain, Resend only delivers to the address the Resend
  account was registered with.

## Switching to handymankanata.ca

1. In Cloudflare DNS for the domain, proxy off (grey cloud):
   - `A` `@` -> `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` `www` -> `avergeichik.github.io`
2. GitHub -> Settings -> Pages -> Custom domain: `handymankanata.ca`; once the
   certificate is issued, tick Enforce HTTPS.
3. Set the `VITE_BASE` variable to `/` and re-run the deploy workflow.

## Photos

The placeholder photos in `public/images/` are CC0 (public domain) images from
StockSnap and rawpixel, found through Openverse. Replace them with real work as
it becomes available.
