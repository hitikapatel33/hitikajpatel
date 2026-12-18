/* global document, innerWidth */
import assert from 'node:assert/strict'
import { env } from 'node:process'
import { chromium } from 'playwright'
import { AxeBuilder } from '@axe-core/playwright'
import { preview } from 'vite'
import { projects, projectPath } from '../src/content/projects.ts'
import { rotations, experiencePath } from '../src/content/experience.ts'

const routes = ['', ...projects.map(p => projectPath(p.slug)), ...rotations.map(r => experiencePath(r.slug))]
const server = await preview({ preview: { host: '127.0.0.1', port: 0 } })
const failures = []
let browser
try {
  const base = server.resolvedUrls.local[0]
  browser = await chromium.launch({ channel: env.CHROME_CHANNEL })
  const context = await browser.newContext({ reducedMotion: 'reduce' })
  const page = await context.newPage()
  page.on('pageerror', err => failures.push(err.message))
  page.on('console', msg => { if (msg.type() === 'error') failures.push(msg.text()) })
  for (const route of routes) {
    const response = await page.goto(new URL(route, base).href)
    assert.equal(response.status(), 200)
    assert.match(await response.text(), /<h1[^>]*>[^<]+<\/h1>/)
    assert.equal(new URL(await page.getAttribute('link[rel="canonical"]', 'href')).pathname, new URL(page.url()).pathname)
    await page.waitForSelector('h1')
    await page.evaluate(() => document.fonts.ready)
    for (const width of [1440, 1024, 768, 390, 320]) {
      await page.setViewportSize({ width, height: 840 })
      if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)) {
        failures.push([route, width, 'overflow'])
      }
      if (width !== 1440 && width !== 320) continue
      await page.emulateMedia({ colorScheme: width === 1440 ? 'light' : 'dark' })
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze()
      for (const violation of results.violations) {
        failures.push([route, width, violation.id, violation.nodes.map(n => n.target)])
      }
    }
    await page.setViewportSize({ width: 640, height: 480 })
    await page.addStyleTag({ content: 'html { font-size: 200% }' })
    if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)) {
      failures.push([route, '200% text', await page.evaluate(() =>
        Array.from(document.querySelectorAll('body *')).filter(el => el.getBoundingClientRect().right > innerWidth + 1)
          .slice(0, 6).map(el => el.tagName + '.' + el.className))])
    }
  }
  await page.goto(base + '#leadership')
  for (const width of [1280, 320]) {
    await page.setViewportSize({ width, height: 800 })
    const photos = page.locator('.community-photo button')
    assert.equal(await photos.count(), 3)
    for (const button of await photos.all()) {
      await button.focus()
      await page.keyboard.press('Enter')
      const viewer = page.getByRole('dialog')
      await viewer.waitFor()
      const image = viewer.locator('img')
      await image.evaluate(img => img.decode())
      assert.equal(await image.getAttribute('src'), await button.locator('img').getAttribute('src'))
      assert.equal(await viewer.evaluate(el => el.scrollWidth > el.clientWidth), false)
      await page.keyboard.press('ArrowRight')
      assert.notEqual(await image.getAttribute('src'), await button.locator('img').getAttribute('src'))
      await viewer.getByRole('button', { name: 'Previous photo' }).click()
      await page.keyboard.press('Escape')
      await viewer.waitFor({ state: 'hidden' })
      assert(await button.evaluate(el => document.activeElement === el))
    }
  }
  await page.goto(base)
  await page.keyboard.press('Tab')
  assert.equal(await page.locator('.skip:focus').count(), 1)
  await page.keyboard.press('Enter')
  await page.waitForSelector('main:focus')
  await page.locator('.menu-toggle').focus()
  await page.keyboard.press('Enter')
  await page.keyboard.press('Tab')
  await page.waitForSelector('nav a:focus')
  await page.keyboard.press('Escape')
  await page.waitForSelector('.menu-toggle:focus')
  await page.selectOption('select', 'light')
  await page.reload()
  await page.waitForSelector('html[data-theme="light"]')
  assert.equal(await page.inputValue('select'), 'light')
  assert.equal(await page.getByRole('main').count(), 1)
  assert.equal(await page.getByRole('heading', { level: 1 }).count(), 1)
  assert.deepEqual(failures, [])
  console.log('Checked %d pages for accessibility, layout overflow and static content.', routes.length)
} finally {
  await browser?.close()
  await server.close()
}
