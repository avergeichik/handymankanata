// After `vite build`: put 404.html where GitHub Pages looks for it, write the
// sitemap from the pages that were actually built, and shrink any oversized
// photos that were uploaded through the CMS.
import { existsSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs'
import { extname, join, relative } from 'node:path'
import sharp from 'sharp'

const dist = 'dist'
const origin = 'https://handymankanata.ca'

renameSync(join(dist, '404/index.html'), join(dist, '404.html'))
rmSync(join(dist, '404'), { recursive: true })

const files = readdirSync(dist, { recursive: true }).map(String)

const urls = files
  .filter((f) => f.endsWith('index.html'))
  .map((f) => '/' + f.replace(/\\/g, '/').replace(/index\.html$/, ''))
  .sort()
writeFileSync(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.map((u) => `  <url><loc>${origin}${u}</loc></url>`).join('\n') +
    `\n</urlset>\n`,
)

const images = join(dist, 'images')
if (existsSync(images)) {
  for (const name of readdirSync(images, { recursive: true }).map(String)) {
    if (!['.jpg', '.jpeg', '.png', '.webp'].includes(extname(name).toLowerCase())) continue
    const path = join(images, name)
    const input = readFileSync(path)
    const { width, height } = await sharp(input).metadata()
    if (Math.max(width, height) <= 1920 && input.length < 600 * 1024) continue
    // rotate() applies the EXIF orientation; the output carries no EXIF, so no GPS either.
    const output = await sharp(input)
      .rotate()
      .resize({ width: 1920, height: 1920, fit: 'inside', withoutEnlargement: true })
      .toBuffer()
    writeFileSync(path, output)
    console.log(`optimized ${relative(dist, path)}: ${Math.round(input.length / 1024)}k -> ${Math.round(output.length / 1024)}k`)
  }
}

console.log(`sitemap: ${urls.length} pages`)
