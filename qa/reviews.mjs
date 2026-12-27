import assert from 'node:assert/strict'

const places = {
  sennaya: ['93310889194', '4785602885143124'],
  profsoyuznaya: ['80947711455', '70000001089895151']
}

async function verifyLinks(page, studio) {
  const links = await page.locator('.review-site:visible').evaluateAll(elements => elements.map(el => {
    if (el.target !== '_blank' || !el.relList.contains('noopener')) throw new Error('Review link must open separately')
    return el.href
  }))
  const [yandex, gis] = places[studio]
  assert.deepEqual(links, [
    'https://yandex.ru/maps/org/malina/' + yandex + '/reviews/?add-review=true',
    'https://2gis.ru/kostroma/firm/' + gis + '/addreview',
    'https://search.google.com/local/writereview?placeid=ChIJvXacGB5QrUYRN9aUahHBF1U'
  ])
}

export async function reviewFlow(page, { url, mobile, accessibility, save }) {
  const id = mobile ? 'mobile' : 'desktop'
  const destination = new URL('reviews/',url)
  for (const selector of ['.links', '.menu-links', '.studio-actions', '.social']) {
    assert.equal(await page.locator(selector + ' a[href="./reviews/"]').evaluate(link => link.href), destination.href)
  }
  if (mobile) await page.locator('.burger').click()
  await page.locator((mobile ? '.menu-links' : '.links') + ' a[href="./reviews/"]').click()
  await page.waitForURL(destination.href)
  await page.evaluate(() => Promise.all([document.fonts.ready, ...Array.from(document.images, image => image.decode())]))
  await page.waitForTimeout(1000)
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true)
  await verifyLinks(page,'sennaya')
  await save(page,id+'-review-page')
  await accessibility(page,id+' review page')
  await page.getByText('Профсоюзная, 18Б',{exact:true}).click()
  await verifyLinks(page,'profsoyuznaya')
  assert.equal(new URL(page.url()).hash,'#profsoyuznaya')
  await page.reload()
  await page.waitForSelector('.profsoyuznaya a')
  await verifyLinks(page,'profsoyuznaya')
  await page.getByText('Сенная, 22/22',{exact:true}).click()
  await verifyLinks(page,'sennaya')

  // Isolate copy tests from the device clipboard, including the permission-denied path.
  await page.evaluate(() => {
    Object.defineProperty(navigator,'clipboard',{value:{
      async writeText(text) {
        if (window.denyClipboard) throw new DOMException('Denied','NotAllowedError')
        window.testCopy = text
      }
    }})
  })
  const open = page.locator('.draft-open')
  const copy = page.locator('.copy')
  const message = page.locator('#message')
  await open.click()
  await page.waitForTimeout(500)
  assert.ok(await copy.isDisabled())
  await accessibility(page, id+' draft')
  await message.fill('   ')
  assert.ok(await copy.isDisabled())
  const sample = 'Тестовый черновик.\nВторая строка'
  await message.fill(sample)
  await page.keyboard.press('Escape')
  await open.click()
  assert.equal(await message.inputValue(),sample)
  await copy.click()
  await page.locator('#draft').waitFor({state:'hidden'})
  assert.equal(await page.evaluate(() => window.testCopy),sample)
  assert.equal(await page.locator('.notice').textContent(),'Текст скопирован')
  await open.click()
  await page.evaluate(() => { window.denyClipboard=true })
  await copy.click()
  await page.locator('.copy-status').waitFor()
  assert.equal(await message.evaluate(el => el.selectionEnd - el.selectionStart),sample.length)
  await page.locator('#draft .close').click()
  await page.locator('.return-home').click()
  await page.waitForURL(url.href)
  console.log(id, 'review page, two locations, service URLs, draft copy and fallback OK')
}
