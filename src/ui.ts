import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export const motion = window.matchMedia('(prefers-reduced-motion: reduce)')

export function find<T extends Element = HTMLElement>(selector: string, root: ParentNode = document) {
  const match = root.querySelector<T>(selector)
  if (!match) throw new Error('Не найден элемент ' + selector)
  return match
}

export function all<T extends Element = HTMLElement>(selector: string, root: ParentNode = document) {
  return Array.from(root.querySelectorAll<T>(selector))
}

export const pad = (n: number) => String(n).padStart(2, '0')

function onSwipe(area: HTMLElement, step: (direction: number) => void) {
  let start: PointerEvent | undefined
  area.addEventListener('pointerdown', e => {
    if (!e.isPrimary || e.button !== 0) return
    start = e
    area.setPointerCapture(e.pointerId)
  })
  area.addEventListener('pointerup', e => {
    if (!start || start.pointerId !== e.pointerId) return
    const dx = e.clientX - start.clientX
    const dy = e.clientY - start.clientY
    if (Math.abs(dx) > Math.max(36, Math.abs(dy) * 1.6)) step(dx < 0 ? 1 : -1)
    start = undefined
  })
  area.addEventListener('pointercancel', () => { start = undefined })
}

function onArrows(area: HTMLElement, step: (direction: number) => void) {
  find('.previous', area).addEventListener('click', () => step(-1))
  find('.next', area).addEventListener('click', () => step(1))
  area.addEventListener('keydown', e => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
    e.preventDefault()
    step(e.key === 'ArrowLeft' ? -1 : 1)
  })
}

export function cover() {
  const slides = all('.scene')
  const count = find('.counter')
  const announcement = find('#current-look')
  let current = 0
  let transition: gsap.core.Timeline | undefined
  function move(direction: number) {
    transition?.progress(1)
    const previous = slides[current]
    current = (current + direction + slides.length) % slides.length
    const selected = slides[current]
    selected.classList.add('is-active')
    selected.removeAttribute('aria-hidden')
    previous.setAttribute('aria-hidden', 'true')
    count.style.setProperty('--offset', current * 100 + '%')
    find('span', count).textContent = pad(current + 1)
    announcement.textContent = selected.dataset.look + ', ' + (current + 1) + ' из ' + slides.length
    find<HTMLMetaElement>('meta[name="theme-color"]').content = getComputedStyle(selected).backgroundColor
    if (motion.matches) {
      previous.classList.remove('is-active')
      return
    }
    const origin = direction > 0 ? '80% 75%' : '12% 80%'
    transition = gsap.timeline({
      defaults: { ease: 'power3.inOut' },
      onComplete() {
        previous.classList.remove('is-active')
        gsap.set(selected, { clearProps: 'zIndex,clipPath' })
        gsap.set(find('img', selected), { clearProps: 'transform' })
      }
    })
    transition
      .set(selected, { zIndex: 1 })
      .fromTo(selected, { clipPath: 'circle(0% at ' + origin + ')' },
        { clipPath: 'circle(165% at ' + origin + ')', duration: .93 })
      .fromTo(find('img', selected), { scale: 1.12 }, { scale: 1, duration: 1.03, ease: 'power3.out' }, 0)
      .fromTo(find('span', count), { y: 8, opacity: .2 }, { y: 0, opacity: 1, duration: .45 }, 0)
  }
  onArrows(find('.hero-control'), move)
  onSwipe(find('.hero-photos'), move)
}

function openModal(dialog: HTMLDialogElement) {
  dialog.showModal()
  dialog.scrollTop = 0
  if (motion.matches) return
  gsap.fromTo(dialog.firstElementChild, { y: 16, opacity: .1 }, {
    y: 0, opacity: 1, ease: 'power3.out', overwrite: true, duration: .44, clearProps: 'opacity,transform'
  })
}

export function dialogs() {
  const menu = find<HTMLDialogElement>('#menu')
  const booking = find<HTMLDialogElement>('#booking')
  for (const dialog of all<HTMLDialogElement>('dialog')) {
    find('.close', dialog).addEventListener('click', () => dialog.close())
    dialog.addEventListener('click', e => {
      if (e.target === dialog) dialog.close()
    })
  }
  for (const link of all('.links a')) {
    const mobileLink = link.cloneNode(true) as HTMLAnchorElement
    mobileLink.addEventListener('click', () => menu.close())
    find('.menu-links').append(mobileLink)
  }
  for (const location of all('.address')) {
    const link = find('.button', location).cloneNode(true) as HTMLAnchorElement
    link.removeAttribute('class')
    link.removeAttribute('aria-label')
    link.firstChild!.textContent = find('h3', location).textContent
    find('.booking-list').append(link)
  }
  find('.burger').addEventListener('click', () => openModal(menu))
  for (const link of all('[data-book]')) {
    link.setAttribute('aria-haspopup', 'dialog')
    link.addEventListener('click', e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      e.preventDefault()
      if (menu.open) menu.close()
      openModal(booking)
    })
  }
}

export function serviceMenu() {
  const panels = all<HTMLDetailsElement>('.prices details')
  let active = panels.find(item => item.open)
  // Open panels may coexist briefly while their heights cross over.
  for (const item of panels) {
    item.removeAttribute('name')
    find('summary', item).addEventListener('click', e => {
      e.preventDefault()
      const next = active === item ? undefined : item
      const previous = active
      active = next
      const finish = () => {
        if (next && next.getBoundingClientRect().top < 0) {
          next.scrollIntoView({ block: 'start', behavior: motion.matches ? 'instant' : 'smooth' })
        }
        ScrollTrigger.refresh()
      }
      const targets = [previous, next].filter((el): el is HTMLDetailsElement => !!el)
      for (const target of targets) {
        gsap.killTweensOf(target, 'height,overflow')
        const opening = target === next
        const height = target.getBoundingClientRect().height
        target.open = true
        const top = find('summary', target).offsetHeight + target.clientTop
        const bottom = find('.price-list', target).offsetHeight
        gsap.fromTo(target, { height, overflow: 'clip' }, {
          height: opening ? top + bottom : top,
          duration: motion.matches ? 0 : .46,
          ease: 'power3.inOut',
          onComplete: () => {
            target.open = opening
            gsap.set(target, { clearProps: 'height,overflow' })
            if (target === targets.at(-1)) finish()
          }
        })
      }
    })
  }
}

export function gallery() {
  const track = find('.gallery-track')
  const links = all<HTMLAnchorElement>('.idea', track)
  const dialog = find<HTMLDialogElement>('#lightbox')
  const media = find('.lightbox-media', dialog)
  const download = find<HTMLAnchorElement>('.save-idea', dialog)
  let current = 0

  onArrows(find('.gallery-control'), step => {
    const gap = links[1].offsetLeft - links[0].offsetLeft
    const max = track.scrollWidth - track.clientWidth
    let left = track.scrollLeft + step * gap
    if (step === 1 && track.scrollLeft >= max - 2) left = 0
    if (step === -1 && track.scrollLeft <= 2) left = max
    track.scrollTo({ left, behavior: motion.matches ? 'instant' : 'smooth' })
  })

  function select(index: number, direction = 0) {
    current = (index + links.length) % links.length
    const link = links[current]
    const img = find<HTMLImageElement>('img', link).cloneNode() as HTMLImageElement
    img.loading = 'eager'
    img.draggable = false
    media.replaceChildren(img)
    download.href = link.href
    download.download = 'Malina-' + pad(current + 1) + '.webp'
    find('#idea-title', dialog).textContent = find('span', link).textContent
    find('.lightbox-info p', dialog).textContent = link.dataset.description!
    find('.idea-meta', dialog).textContent = pad(current + 1) + ' / ' + pad(links.length) + '　·　' + link.dataset.shape
    if (!direction || motion.matches) return
    gsap.from(img, { xPercent: 14 * direction, opacity: .25, duration: .48, ease: 'power3.out' })
    gsap.fromTo('.lightbox-info h2', { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: .42, overwrite: true })
  }

  links.forEach((link, index) => {
    link.setAttribute('aria-haspopup', 'dialog')
    link.addEventListener('click', e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      e.preventDefault()
      const from = find('img', link).getBoundingClientRect()
      select(index)
      openModal(dialog)
      if (motion.matches) return
      const to = media.getBoundingClientRect()
      gsap.fromTo(media, {
        x: from.x - to.x, y: from.y - to.y,
        scaleX: from.width / to.width, scaleY: from.height / to.height, transformOrigin: 'top left'
      }, { x: 0, y: 0, scale: 1, duration: .55, ease: 'power3.out', overwrite: true, clearProps: 'transform' })
    })
  })
  const advance = (n: number) => select(current + n, n)
  onArrows(dialog, advance)
  onSwipe(media, advance)
}
