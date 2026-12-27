import assert from 'node:assert/strict'
import { mkdir, readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { preview } from 'vite'
import { launch } from './browser.mjs'
import { reviewFlow } from './reviews.mjs'

const engine = process.env.ENGINE || 'chromium'
const server = process.env.BASE_URL ? null : await preview({
  base: '/malina-kostroma/',
  preview: { host: '127.0.0.1', port: 4194 }
})
const url = new URL(process.env.BASE_URL ?? server.resolvedUrls.local[0])
const browser = await launch(engine)
const basePath = new URL('.', url).pathname
const require = createRequire(import.meta.url)
const errors = []
const reports = []
const results = 'artifacts/' + engine
await mkdir('artifacts', { recursive: true })

async function visit(width, height, reducedMotion = 'no-preference', noGL = false) {
  const page = await browser.newPage({
    viewport: { width, height }, hasTouch: width < 1000, reducedMotion,
    isMobile: width < 700, acceptDownloads: true, locale: 'ru-RU'
  })
  if (noGL) await page.addInitScript(() => {
    const getContext = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function(type, ...args) {
      return type === 'webgl2' ? null : getContext.call(this, type, ...args)
    }
  })
  page.on('pageerror', e => errors.push(e.message))
  page.on('console', m => {
    if (m.type() === 'error') errors.push(m.text().slice(0, 300))
  })
  page.on('response', r => { if (r.status() >= 400) errors.push(r.status() + ' ' + r.url()) })
  page.setDefaultTimeout(10000)
  const response = await page.goto(url.href, { waitUntil: 'load', timeout: 35000 })
  assert.equal(response.status(), 200)
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(reducedMotion === 'reduce' ? 100 : 1500)
  assert.deepEqual(await page.locator('section').evaluateAll(sections => sections.map(s => s.id)),
    ['home', 'services', 'palette', 'gallery', 'studio', 'contacts'])
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
  assert.ok(overflow <= 1, 'Viewport overflows by ' + overflow)
  return page
}

async function accessibility(page, at) {
  if (!await page.evaluate(() => Boolean(window.axe))) await page.addScriptTag({path: require.resolve('axe-core/axe.min.js')})
  const violations = await page.evaluate(async () => {
    const { violations } = await window.axe.run(document, { runOnly: {type: 'tag', values: ['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']} })
    return violations.map(v => ({
      id: v.id, nodes: v.nodes.slice(0,4).map(n => [n.target, n.failureSummary])
    }))
  })
  if (violations.length) errors.push({ at, violations })
  reports.push(at + ': ' + violations.length + ' axe issues')
}

async function go(page, section, wait = 50) {
  await page.locator('#' + section).evaluate(el => el.scrollIntoView({ block: 'start', behavior: 'instant' }))
  await page.waitForTimeout(wait)
}

async function save(page, name) {
  await page.screenshot({path: results + '-' + name + '.jpg',quality: 90})
}

async function download(page, selector, name, format) {
  const [file] = await Promise.all([page.waitForEvent('download'), page.locator(selector).click()])
  assert.equal(await file.failure(), null)
  const path = results + '-' + name + '.' + format
  await file.saveAs(path)
  const bytes = await readFile(path)
  assert.ok(bytes.length > 5000)
  if (format === 'png') {
    assert.equal(bytes.subarray(1,4).toString(), 'PNG')
    assert.equal(bytes.readUInt32BE(16), 1200)
    assert.equal(bytes.readUInt32BE(20), 1500)
  } else assert.equal(bytes.subarray(8,12).toString(), 'WEBP')
}

async function completeFlow(mobile) {
  const id = mobile ? 'mobile' : 'desktop'
  const page = await visit(...(mobile ? [390,844] : [1440,900]))
  try {
    const fetched = await page.evaluate(() => performance.getEntriesByType('resource')
      .map(entry => new URL(entry.name).pathname.split('/').pop()))
    assert.ok(!fetched.some(name => /^(label\.webp|model-|three-core-)/.test(name)), '3D resources loaded on the cover')
    assert.ok(!fetched.some(name => /^(orchid|cherry)(-\d+)?\.(webp|avif)$/.test(name)), 'Hidden hero images requested too early')
    assert.equal(fetched.filter(name => /^hero(-\d+)?\.(webp|avif)$/.test(name)).length,1)
    await save(page, id + '-cover')
    if (mobile) {
      await page.locator('.burger').click()
      await page.waitForTimeout(540)
      await save(page, id + '-menu')
      assert.equal(await page.locator('.menu-links a').count(),6)
      await accessibility(page, 'menu')
      await page.keyboard.press('Escape')
    }
    const looks = page.locator('.look')
    assert.equal(await looks.count(), 3)
    await looks.nth(1).click()
    await page.locator('.scene-cream.is-active').waitFor()
    assert.match(await page.locator('#current-look').innerText(),/орхидея/)
    assert.equal(await looks.nth(1).getAttribute('aria-pressed'),'true')
    await looks.nth(1).press('ArrowRight')
    await page.locator('.scene-lilac.is-active').waitFor()
    assert.equal(await looks.nth(2).getAttribute('aria-pressed'),'true')
    await looks.nth(2).press('Home')
    await page.locator('.scene:first-child.is-active').waitFor()
    await page.waitForTimeout(1050)
    await page.locator('.hero [data-book]').click()
    await page.waitForTimeout(500)
    await save(page, id + '-booking')
    const bookingLinks = await page.locator('.booking-list a').evaluateAll(els => els.map(el => el.href))
    assert.deepEqual(bookingLinks, ['170','19098'].map(n => 'https://site.saby.ru/booking/f66aa2f3-8163-4566-8dff-6e979818e389?pointId=' + n))
    assert.deepEqual(bookingLinks, await page.locator('.address .button').evaluateAll(els => els.map(el => el.href)))
    await accessibility(page, id + ' booking')
    await page.keyboard.press('Escape')
    assert.equal(await page.locator('dialog[open]').count(),0)
    if (mobile) await page.locator('.burger').click()
    await page.locator((mobile ? '.menu-links' : '.links') + ' a[href="#services"]').click()
    await page.waitForFunction(() => Math.abs(document.getElementById('services').getBoundingClientRect().top) < 3)
    await page.waitForTimeout(1000)
    const details = page.locator('.prices details')
    for (const i of [1,2,3,4,5,0]) {
      await details.nth(i).locator('summary').click()
      await page.waitForTimeout(600)
      assert.equal(await page.locator('.prices [open]').count(), 1)
      assert.equal(await details.nth(i).locator('dl').isVisible(), true)
      assert.equal(await details.nth(i).evaluate(e => e.style.height), '')
    }
    await page.locator('.services [data-book]').click()
    assert.equal(await page.locator('#booking').isVisible(), true)
    await page.locator('#booking .close').click()

    await go(page, 'palette')
    await page.locator('.model[data-status="ready"]').waitFor()
    const assets = await page.evaluate(() => performance.getEntriesByType('resource')
      .map(entry => ({ name: new URL(entry.name).pathname.split('/').pop(), start: entry.startTime, end: entry.responseEnd })))
    const labels = assets.filter(item => item.name === 'label.webp')
    const model = assets.find(item => item.name.startsWith('model-'))
    assert.equal(labels.length, 1)
    assert.ok(model && labels[0].start <= model.end, 'The jar label should load alongside the model')
    await page.waitForTimeout(1100)
    const canvas = page.locator('#jar')
    const bounds = await canvas.boundingBox()
    const { x, y, width, height } = bounds
    await page.mouse.move(x + width * .44, y + height * .6)
    await page.mouse.down()
    await page.mouse.move(x + width * .67, y + height * .6, {steps: 10})
    await page.mouse.up()
    await page.waitForTimeout(400)
    assert.ok(Number(await canvas.getAttribute('aria-valuenow')) > 40)
    await canvas.press('Enter')
    assert.equal(await canvas.getAttribute('aria-valuenow'),'0')
    const swatches = page.locator('.shade-controls input')
    for (const i of [1,2,3,4,5,0]) {
      await swatches.nth(i).check()
      await page.waitForTimeout(690)
      assert.equal(await page.locator('.shade-name').textContent(),await swatches.nth(i).getAttribute('data-name'))
      if (i===1 || i===5) await save(page,id+'-shade-'+i)
    }
    await download(page,'#save-shade',id+'-export','png')

    await go(page, 'gallery', 1600)
    const track = page.locator('.gallery-track')
    await page.locator('.gallery-control .next').click()
    await page.waitForTimeout(850)
    assert.ok(await track.evaluate(el => el.scrollLeft > 80))
    await page.locator('.gallery-control .previous').click()
    await page.waitForTimeout(850)
    assert.ok(await track.evaluate(el => el.scrollLeft < 3))
    await page.locator('.idea').first().click()
    await page.waitForTimeout(700)
    assert.equal(await page.locator('#idea-title').innerText(), 'Тонкий френч')
    await save(page,id+'-idea')
    await accessibility(page, id + ' lightbox')
    await page.keyboard.press('ArrowLeft')
    assert.equal(await page.locator('#idea-title').innerText(), 'Жидкое серебро')
    await page.locator('#lightbox .next').click()
    await page.waitForTimeout(480)
    await download(page,'.save-idea',id+'-manicure','webp')
    await page.locator('#lightbox .close').click()
    await go(page, 'studio', 1300)
    await go(page, 'contacts', 1400)
    assert.equal(await page.locator('.address').count(), 2)
    assert.ok(await page.locator('.address').first().isVisible())
    const issues = await page.evaluate(async base => {
      const bad = []
      for (const img of document.images) {
        img.loading = 'eager'
        try { await img.decode() } catch { bad.push(img.src) }
      }
      for (const el of document.links) {
        if (el.origin === location.origin && !el.pathname.startsWith(base)) bad.push(el.href)
        if (el.getAttribute('href')?.startsWith('#') && !document.getElementById(el.hash.slice(1))) bad.push(el.href)
      }
      return bad
    }, basePath)
    assert.deepEqual(issues, [])
    await page.locator('.back').click()
    await page.waitForFunction(() => window.scrollY < 2)
    await page.waitForTimeout(300)
    await accessibility(page,id + ' site')
    console.log(id, 'all six sections, navigation, downloads, 3D controls OK')
    await reviewFlow(page, { url, mobile, accessibility, save })
  } finally { await page.close() }
}

async function delayedStartup() {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })
  let delayed = false
  await page.route('**/assets/index-*.js', async route => {
    delayed = true
    await page.waitForTimeout(1400)
    await route.continue()
  })
  try {
    const response = await page.goto(url.href, { waitUntil: 'domcontentloaded', timeout: 35000 })
    assert.equal(response.status(), 200)
    assert.ok(delayed)
    const logo = page.locator('.hero-content h1')
    const visible = await logo.evaluate(async el => {
      for (let frame = 0; frame < 14; frame++) {
        await new Promise(resolve => requestAnimationFrame(resolve))
        const style = getComputedStyle(el)
        if (style.clipPath !== 'none' || style.opacity !== '1') return false
      }
      return true
    })
    assert.ok(visible, 'The logo disappeared after the deferred script loaded')
    console.log('Stable cover on delayed script load OK')
  } finally { await page.close() }
}

async function imageFallback() {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce'
  })
  page.setDefaultTimeout(7500)
  try {
    await page.route(/\/images\/(hero|orchid|cherry|letter)-\d+\.avif$/, route => route.abort('failed'))
    await page.route('**/images/cherry.webp', route => route.abort('failed'))
    await page.goto(url.href, { waitUntil: 'load', timeout: 35000 })
    const verifyPhoto = async (selector, name) => {
      await page.waitForFunction(([selector, path]) => {
        const image = document.querySelector(selector)
        return image?.currentSrc.endsWith(path) && image.naturalWidth > 0
      }, [selector, '/images/' + name + '.webp'])
    }
    await verifyPhoto('.scene.is-active img', 'hero')
    const buttons = page.locator('.look')
    await buttons.nth(1).tap()
    await verifyPhoto('.scene.is-active img', 'orchid')
    await buttons.nth(2).tap()
    await page.locator('#current-look.unavailable').waitFor()
    await verifyPhoto('.scene.is-active img', 'orchid')
    await page.unroute('**/images/cherry.webp')
    await buttons.nth(2).tap()
    await verifyPhoto('.scene.is-active img', 'cherry')
    assert.equal(await page.locator('#current-look.unavailable').count(), 0)
    await page.goto(new URL('reviews/',url).href)
    await verifyPhoto('.letter img', 'letter')
    console.log('AVIF failure, WebP fallback and retry after reconnection OK')
  } finally { await page.close() }
}

async function limits() {
  const page = await visit(768,1024,'reduce')
  await go(page, 'palette')
  await page.locator('.model[data-status="ready"]').waitFor()
  await page.locator('input[name="shade"]').last().check()
  await page.waitForTimeout(200)
  assert.equal(await page.locator('.shade-number').innerText(),'06')
  assert.equal(await page.locator('.ring-type').evaluate(el => getComputedStyle(el).animationName), 'none')
  await save(page, 'reduced')
  await page.close()
  const fallback = await visit(375,667,'reduce',true)
  await go(fallback,'palette')
  await fallback.locator('.model[data-status="unavailable"]').waitFor()
  await fallback.locator('input[name="shade"]').nth(2).check()
  await download(fallback,'#save-shade','no-webgl','png')
  await fallback.close()
  console.log('reduced motion and WebGL-disabled fallback OK')
}

try {
  await imageFallback()
  await delayedStartup()
  await completeFlow(false)
  await completeFlow(true)
  await limits()
  console.log(reports)
  if (errors.length) console.log(JSON.stringify(errors,null,2))
  assert.equal(errors.length, 0)
} finally {
  await browser.close()
  await server?.close()
}
