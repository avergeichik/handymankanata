import { readdirSync, readFileSync } from 'node:fs'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { vitePrerenderPlugin } from 'vite-prerender-plugin'

// Every published JSON file in content/services and content/areas is a page,
// so adding one through the CMS is enough to get it built.
const pages = (dir) =>
  readdirSync(`content/${dir}`)
    .filter((f) => f.endsWith('.json'))
    .filter((f) => JSON.parse(readFileSync(`content/${dir}/${f}`, 'utf8')).published !== false)
    .map((f) => `/${dir}/${f.replace(/\.json$/, '')}`)

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    // '/' for handymankanata.ca, '/handymankanata/' for the GitHub Pages
    // project URL. From .env locally, from a repository variable in CI.
    base: process.env.VITE_BASE || env.VITE_BASE || '/',
    plugins: [
      react(),
      ...vitePrerenderPlugin({
        renderTarget: '#root',
        additionalPrerenderRoutes: ['/services', ...pages('services'), '/areas', ...pages('areas'), '/privacy', '/404'],
      }),
    ],
  }
})
