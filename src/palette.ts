import { gsap } from 'gsap'
import { all, find, motion, pad } from './ui'
import type { createModel } from './model'

type Jar = Awaited<ReturnType<typeof createModel>>

function saveReference(input: HTMLInputElement, jar?: Jar) {
  const page = document.createElement('canvas')
  page.width = 1200
  page.height = 1500
  const ctx = page.getContext('2d')
  if (!ctx) throw new Error('Canvas 2D недоступен')
  ctx.fillStyle = input.dataset.bg!
  ctx.fillRect(0, 0, page.width, page.height)
  if (!jar?.stamp(ctx, input.value)) {
    ctx.fillStyle = input.value
    ctx.beginPath()
    ctx.arc(600, 590, 365, 0, 2 * Math.PI)
    ctx.fill()
  }
  ctx.textAlign = 'center'
  ctx.fillStyle = '#700826'
  ctx.font = '500 118px "Cormorant Garamond Variable", Georgia, serif'
  ctx.fillText(input.dataset.name!, 600, 1190, 1080)
  ctx.font = '500 38px "Manrope Variable", Arial, sans-serif'
  ctx.fillText('Malina   /   Кострома   /   ' + input.value.toUpperCase(), 600, 1290)
  ctx.fillStyle = input.value
  ctx.fillRect(100, 1380, 1000, 24)
  const anchor = document.createElement('a')
  anchor.download = 'Malina-' + input.value.slice(1) + '.png'
  anchor.href = page.toDataURL('image/png')
  anchor.click()
}

export function palette() {
  const section = find('.palette')
  const box = find('.model')
  const canvas = find<HTMLCanvasElement>('#jar')
  const chips = all<HTMLInputElement>('[name="shade"]')
  const caption = find('.shade-caption')
  const status = find('.status')
  let selected = chips.find(input => input.checked) ?? chips[0]
  let jar: Jar | undefined

  const observer = new IntersectionObserver(async ([entry]) => {
    if (!entry.isIntersecting) return
    observer.disconnect()
    box.dataset.status = 'loading'
    try {
      // Decode the label while the 3D module downloads.
      const artwork = new Image()
      artwork.src = import.meta.env.BASE_URL + 'images/label.webp'
      const [{ createModel }] = await Promise.all([import('./model'), artwork.decode()])
      const firstColor = selected.value
      jar = await createModel(canvas, firstColor, artwork)
      if (selected.value !== firstColor) jar.setColor(selected.value)
    } catch (error) {
      console.warn('3D-просмотр недоступен, палитра работает в режиме образцов.', error)
      box.dataset.status = 'unavailable'
    }
  }, { rootMargin: '620px 0px' })
  observer.observe(box)

  function update(input: HTMLInputElement, initial = false) {
    selected = input
    const animate = !motion.matches && !initial
    section.style.setProperty('--paint', input.value)
    gsap.to(section, {
      '--tint': input.dataset.bg, duration: animate ? .66 : 0, ease: 'power2.inOut', overwrite: 'auto'
    })
    find('.shade-name').textContent = input.dataset.name!
    find('.shade-number').textContent = pad(chips.indexOf(input) + 1)
    if (animate) {
      gsap.fromTo(caption, { y: 12, opacity: .15 }, { y: 0, opacity: 1, duration: .46, ease: 'power2.out', overwrite: true })
    }
    jar?.setColor(input.value)
    status.textContent = ''
  }
  update(selected, true)
  for (const chip of chips) chip.addEventListener('change', () => update(chip))
  find('#save-shade').addEventListener('click', () => {
    try {
      saveReference(selected, jar)
      status.textContent = 'Карточка оттенка готова'
    } catch (error) {
      console.error('Ошибка экспорта оттенка', error)
      status.textContent = 'Не удалось сохранить. Сделайте снимок экрана.'
    }
  })
}
