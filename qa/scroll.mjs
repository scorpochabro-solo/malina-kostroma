import { mkdir, writeFile } from 'node:fs/promises'
import { launch, localURL } from './browser.mjs'

const width = Number(process.argv[2] || 1440)
const height = Number(process.argv[3] || 900)
const record = process.argv.includes('--record')
const engine = process.env.ENGINE || 'chromium'
const browser = await launch(engine)
const viewport = { width, height }
const id = engine + '-' + width + 'x' + height
await mkdir('artifacts', { recursive: true })
const page = await browser.newPage({
  viewport, locale: 'ru-RU', hasTouch: width < 1000, isMobile: width < 700,
  recordVideo: record ? { dir: 'artifacts', size: viewport } : undefined
})
const errors = []
let navigations = 0
page.on('pageerror', err => errors.push(err.message))
page.on('load', () => { navigations += 1 })
await page.addInitScript(() => {
  window.timings = []
  if (PerformanceObserver.supportedEntryTypes.includes('longtask')) {
    const observer = new PerformanceObserver(list => {
      for (const e of list.getEntries()) window.timings.push([Math.round(e.startTime), Math.round(e.duration)])
    })
    observer.observe({type:'longtask',buffered:true})
  }
})

async function travel(selector, extra = 0, duration = 1600) {
  return page.evaluate(async ({selector,extra,duration}) => {
    const el = document.querySelector(selector)
    const start = scrollY
    const end = Math.min(document.documentElement.scrollHeight - innerHeight,
      start + el.getBoundingClientRect().top + extra)
    const timings = []
    let previous = performance.now()
    const begin = previous
    await new Promise(resolve => {
      function tick(time) {
        const progress = Math.max(0, Math.min(1, (time - begin) / duration))
        const p = .5 - .5 * Math.cos(progress * Math.PI)
        window.scrollTo({top: start + (end - start) * p, behavior: 'instant'})
        if (time > previous) timings.push(time - previous)
        previous = time
        if (progress === 1) resolve()
        else requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    })
    timings.sort((a,b) => a - b)
    return {
      selector, end: Math.round(end), frames: timings.length,
      fps: Math.round(timings.length / (previous - begin) * 1000),
      median: +timings[Math.floor(timings.length * .5)].toFixed(1),
      p95: +timings[Math.floor(timings.length * .95)].toFixed(1),
      max: +timings.at(-1).toFixed(1)
    }
  }, { selector,extra,duration })
}

try {
  const performanceData = []
  await page.goto(localURL, { waitUntil: 'load', timeout: 35000 })
  await page.waitForTimeout(1680)
  if (record) {
    await page.locator('.hero-control .next').click()
    await page.waitForTimeout(1450)
    await page.locator('.hero-control .next').click()
    await page.waitForTimeout(1430)
    await page.locator('.hero-control .next').click()
    await page.waitForTimeout(1210)
  }
  performanceData.push(await travel('#services'))
  await page.waitForTimeout(750)
  if (record) {
    await page.locator('.prices summary').nth(1).click()
    await page.waitForTimeout(930)
  }
  await page.locator('.model[data-status="ready"]').waitFor({timeout:15000})
  const glInfo = await page.locator('#jar').evaluate(c => {
    const gl = c.getContext('webgl2')
    const info = gl.getExtension('WEBGL_debug_renderer_info')
    return {
      width:c.width,height:c.height,renderer:info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER),
      version: gl.getParameter(gl.VERSION)
    }
  })
  performanceData.push(await travel('#palette', 0, 1870))
  await page.waitForTimeout(950)
  if (record) {
    for (const i of [1,5,0]) {
      await page.locator('input[name="shade"]').nth(i).check()
      await page.waitForTimeout(1040)
    }
  } else performanceData.push(await travel('#palette',0,2000))
  performanceData.push(await travel('#gallery'))
  await page.waitForTimeout(1090)
  if (record) {
    await page.locator('.gallery-control .next').click()
    await page.waitForTimeout(850)
    await page.locator('.idea').nth(1).click()
    await page.waitForTimeout(850)
    await page.keyboard.press('ArrowRight')
    await page.waitForTimeout(1090)
    await page.keyboard.press('Escape')
    await page.waitForTimeout(420)
  }
  performanceData.push(await travel('#studio'))
  await page.waitForTimeout(930)
  performanceData.push(await travel('#contacts'))
  await page.waitForTimeout(900)
  performanceData.push(await travel('footer', 250, 980))
  await page.waitForTimeout(1350)
  if (navigations !== 1) throw new Error('Страница перезагрузилась во время замера')
  if (errors.length) throw new Error(errors.join('\n'))
  const longTasks = await page.evaluate(() => window.timings)
  const report = {viewport,engine,glInfo,performanceData,longTasks}
  console.log(JSON.stringify(report))
  await writeFile('artifacts/' + id + (record ? '-record' : '-performance') + '.json',JSON.stringify(report,null,2))
} finally {
  await page.close()
  if (record) {
    await page.video().saveAs('artifacts/' + id + '.webm')
    await page.video().delete()
  }
  await browser.close()
}
