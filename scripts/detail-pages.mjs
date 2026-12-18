import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises'
import { env } from 'node:process'
import { build } from 'vite'
import { rotations, experiencePath } from '../src/content/experience.ts'
import { projects, projectPath } from '../src/content/projects.ts'
import { profile } from '../src/content/profile.ts'

// Vite can emit files from a glob even when the UI that references them is removed.
const local = await readdir('local-photos').catch(error => {
  if (error.code === 'ENOENT') return []
  throw error
})
const assets = await readdir('dist/assets')
for (const file of local.filter(name => name.endsWith('.webp'))) {
  if (assets.some(name => name.startsWith(file.slice(0, -5) + '-') && name.endsWith('.webp'))) {
    throw new Error('Local review image in build: ' + file)
  }
}

const escapeHtml = text => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
const template = await readFile('dist/index.html', 'utf8')
// Use Vite's resolved base even when the build supplied --base on the command line.
const base = template.match(/href="([^"]*)mark\.svg\b/)?.[1]
if (!base?.startsWith('/')) throw new Error('Use an absolute path as the Vite base')
const site = new URL(base, env.SITE_ORIGIN || 'https://hitikapatel33.github.io')
await build({
  base,
  build: { ssr: 'src/render.tsx', outDir: 'node_modules/.cache/portfolio-ssr', emptyOutDir: false },
})
const { render } = await import('../node_modules/.cache/portfolio-ssr/render.js')

const pages = [{
  path: '',
  title: profile.name + ' — Mechanical Engineering Portfolio',
  summary: profile.introduction,
}]
for (const [entries, path] of [[rotations, experiencePath], [projects, projectPath]]) {
  const slugs = new Set()
  for (const entry of entries) {
    if (!/^[a-z0-9-]+$/.test(entry.slug) || slugs.has(entry.slug)) {
      throw new Error('Invalid or duplicate slug ' + entry.slug)
    }
    slugs.add(entry.slug)
    pages.push({ path: path(entry.slug), title: entry.title + ' — ' + profile.name, summary: entry.summary })
  }
}

for (const page of pages) {
  const url = escapeHtml(new URL(page.path, site).href)
  const title = escapeHtml(page.title)
  const description = escapeHtml(page.summary)
  const meta = `<meta name="description" content="${description}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:image" content="${new URL('portfolio.png', site).href}" />
    <meta property="og:image:alt" content="Hitika Patel, mechanical engineering portfolio and chamber wall illustration" />
    <meta name="twitter:card" content="summary_large_image" />`
  const html = template
    .replace(/<title>.*?<\/title>/, () => '<title>' + title + '</title>')
    .replace(/<meta name="description"[^>]+>/, () => meta)
    .replace('<div id="root"></div>', () => '<div id="root">' + render(page.path) + '</div>')
  await mkdir('dist/' + page.path, { recursive: true })
  await writeFile('dist/' + page.path + 'index.html', html)
}
const urls = pages.map(({ path }) => `  <url><loc>${new URL(path, site).href}</loc></url>`)
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>\n`)

// GitHub Pages serves this document for unknown paths under the project base.
const missing = template
  .replace(/<title>.*?<\/title>/, '<title>Page not found — Hitika Patel</title>')
  .replace('<head>', '<head>\n    <meta name="robots" content="noindex" />')
  .replace('<div id="root"></div>', () => '<div id="root">' + render('404.html') + '</div>')
await writeFile('dist/404.html', missing)
