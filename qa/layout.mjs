import { strict as assert } from 'node:assert'
import { launch, localURL } from './browser.mjs'

const browser = await launch(process.env.ENGINE)
const page = await browser.newPage({ reducedMotion:'reduce' })
const sizes = [
  [320,568],[360,640],[375,667],[375,812],[390,844],[412,915],[430,932],[480,800],[540,720],
  [568,320],[600,580],[667,375],[700,840],[720,720],[744,1133],[768,1024],[820,1180],
  [844,390],[896,414],[912,1368],[932,430],[1024,768],[1024,1366],[1180,820],[1280,720],
  [1366,768],[1440,900],[1512,982],[1920,1080],[2560,1080],[2560,1440]
]
try {
  await page.goto(localURL, { waitUntil: 'load' })
  await page.evaluate(async () => {
    await document.fonts.ready
    // Include all three cover images in layout checks, even the on-demand ones.
    for (const slide of document.querySelectorAll('.hero-photo')) slide.loading = 'eager'
  })
  const issues = []
  for (const [width, height] of sizes) {
    await page.setViewportSize({width,height})
    const errors = await page.evaluate(async () => {
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
      const rect = s => document.querySelector(s).getBoundingClientRect()
      const errors = []
      const intersects = (a,b) => a.right > b.left && a.left < b.right && a.bottom > b.top && a.top < b.bottom
      const overlaps = (a,b) => {if (intersects(rect(a),rect(b))) errors.push(a+' overlaps '+b)}
      if (document.documentElement.scrollWidth > innerWidth + 1) errors.push('horizontal overflow')
      if (rect('.hero').bottom - innerHeight > 30) errors.push('cover taller by ' + Math.round(rect('.hero').bottom-innerHeight))
      if (rect('.hero-control').bottom > innerHeight + 1) errors.push('thumbnail controls cut off')
      overlaps('.masthead','.hero-content')
      overlaps('.hero-control','.hero-content .button')
      overlaps('.hero-control','.scroll-seal')
      overlaps('.gallery-control','.gallery h2')
      overlaps('.service-lead h2','.prices')
      overlaps('.shade-controls fieldset','.shade-caption')
      overlaps('.links','.header-phone')
      for (const s of ['.actions','.header-phone','.hero-content h1','.shade-intro h2','.gallery-header','.social','.service-body','.shade-controls fieldset']) {
        const {left,right} = rect(s)
        if (left < -2 || right > innerWidth+2) errors.push(s+' outside')
      }
      for (const [i, fraction] of [.097,.086,.025].entries()) {
        const image = document.querySelectorAll('.hero-photo')[i].getBoundingClientRect()
        const action = rect('.hero-content .button')
        const top = image.y + image.height * fraction
        const title = rect('h1')
        if (image.x + image.width * .42 < action.right && top < action.bottom + 5)
          errors.push('action touches slide ' + i)
        if (image.x + image.width * .47 < title.right && top < title.bottom + 2 && innerWidth <= 750)
          errors.push('title touches slide ' + i)
        if (innerWidth <= 700 && innerHeight > 560 && top - action.bottom > innerHeight * .245)
          errors.push('excess gap above slide ' + i)
      }
      return errors
    })
    if (errors.length) issues.push({width,height,errors})
  }
  await page.goto(new URL('reviews/',localURL).href,{waitUntil:'load'})
  await page.evaluate(() => document.fonts.ready)
  for (const [width, height] of sizes) {
    await page.setViewportSize({width,height})
    const errors = await page.evaluate(async () => {
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
      const rect = s => document.querySelector(s).getBoundingClientRect()
      const errors = []
      const letter = rect('.letter')
      const headline = rect('h1')
      const panel = rect('.feedback')
      if (document.documentElement.scrollWidth > innerWidth + 1) errors.push('horizontal overflow')
      if (headline.bottom > panel.top + 1 || headline.top < rect('.review-header').bottom)
        errors.push('headline overlaps adjacent content')
      if (headline.bottom > letter.top + letter.width * .19 && headline.right > letter.left + letter.width * .065)
        errors.push('headline touches envelope')
      if (rect('.return-home').bottom > letter.top + letter.width * .16) errors.push('back link overlaps image')
      if (rect('.branches').width > panel.width || rect('.branches').height > 90) errors.push('studio selector')
      const links = Array.from(document.querySelectorAll('.review-site')).filter(item => item.offsetWidth)
      if (links.length !== 3) errors.push('missing links')
      for (const el of [...links, ...document.querySelectorAll('.branches label'),document.querySelector('.draft-open')]) {
        const {left,right,height} = el.getBoundingClientRect()
        if (height < 43 || left < 0 || right > innerWidth) errors.push('touch target: '+el.className)
      }
      return errors
    })
    if (errors.length) issues.push({page:'reviews',width,height,errors})
  }
  console.log(sizes.length, 'viewports on homepage and reviews',issues)
  assert.equal(issues.length,0)
} finally { await browser.close() }
