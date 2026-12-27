import { mkdir } from 'node:fs/promises'
import { launch, localURL } from './browser.mjs'

const engine = process.env.ENGINE || 'chromium'
const browser = await launch(engine)
const [sizes = '1440x900', parts = 'home'] = process.argv.slice(2)
await mkdir('artifacts', { recursive: true })
try {
  for (const size of sizes.split(',')) {
    const [width, height] = size.split('x').map(Number)
    const page = await browser.newPage({ viewport: { width, height }, locale: 'ru-RU' })
    page.on('pageerror', e => console.error(e))
    page.on('console', m => { if (['error','warning'].includes(m.type())) console.log(m.text().slice(0,200)) })
    await page.goto(localURL, { waitUntil: 'load' })
    await page.evaluate(() => document.fonts.ready)
    await page.waitForTimeout(1400)
    for (const part of parts.split(',')) {
      if (part === 'orchid' || part === 'cherry') {
        await page.locator('.look').nth(part === 'orchid' ? 1 : 2).click()
      } else {
        await page.locator('#' + part).evaluate(el => el.scrollIntoView({ block: 'start', behavior: 'instant' }))
      }
      if (part === 'palette') {
        await page.locator('.model[data-status="ready"],.model[data-status="unavailable"]').waitFor({ timeout: 12000 })
      }
      await page.waitForTimeout(part === 'home' ? 150 : 1900)
      const path = 'artifacts/' + engine + '-' + size + '-' + part + '.jpg'
      console.log(path, await page.evaluate(() => [window.scrollY, document.documentElement.scrollWidth, document.querySelector('.model')?.dataset.status]))
      await page.screenshot({path, quality: 90})
    }
    await page.close()
  }
} finally {
  await browser.close()
}
