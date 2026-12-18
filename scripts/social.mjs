/* global window */
import { env } from 'node:process'
import { chromium } from 'playwright'
import { preview } from 'vite'

const server = await preview({ preview: { host: '127.0.0.1', port: 0 } })
let browser
try {
  browser = await chromium.launch({ channel: env.CHROME_CHANNEL })
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce', colorScheme: 'light',
  })
  await page.goto(server.resolvedUrls.local[0])
  await page.addStyleTag({ content: `
    header, .disciplines, main > :not(#intro), .intro, .date, .intro-actions, figcaption { display: none }
    .specimen { height: 630px; padding: 0 }
    .tagline { font-size: 34px }
    .label { font-size: 16px }
  ` })
  await page.evaluate(() => window.document.fonts.ready)
  await page.screenshot({ path: 'public/portfolio.png' })
} finally {
  await browser?.close()
  await server.close()
}
