import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { all, find } from './ui'

export function choreography() {
  const match = gsap.matchMedia()
  match.add('(prefers-reduced-motion: no-preference)', () => {
    if (window.scrollY < 10 && !location.hash) {
      gsap.timeline({ defaults: { ease: 'power3.out', clearProps: 'transform,opacity,clipPath' } })
        .from('.hero-photos', { scale: 1.07, transformOrigin: 'right bottom', duration: 1.28 })
        .from('.hero-content h1', { y: 30, clipPath: 'inset(-5% -5% 104% -5%)', duration: .85 }, .04)
        .from('.hero-content p, .hero-content .button', { opacity: 0, y: 18, stagger: .08, duration: .65 }, .24)
        .from('.masthead, .hero-control, .scroll-seal', { opacity: 0, duration: .67 }, .22)
    }

    gsap.timeline({ scrollTrigger: {
      trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true
    } })
      .to('.scene', { yPercent: 16, ease: 'none' }, 0)
      .to('.hero-content', { yPercent: 17, opacity: .15, ease: 'power1.in' }, 0)
      .to('.hero-control, .scroll-seal', { opacity: 0, duration: .15 }, 0)
      .to('.hero-wave path', { attr: { d: 'M0 5 Q420 142 1000 2 V102 H0Z' }, ease: 'power2.out' }, 0)

    for (const heading of all('.reveal')) {
      gsap.from(heading, {
        clipPath: 'inset(-25% -10% 112% -10%)', y: 34, duration: .93, ease: 'power3.out',
        clearProps: 'clipPath,transform',
        scrollTrigger: { trigger: heading, start: 'top 95%', once: true }
      })
    }

    for (const frame of all('.picture')) {
      gsap.fromTo(find('img', frame), { yPercent: -5.8 }, {
        yPercent: 5.8, ease: 'none', scrollTrigger: {
          trigger: frame, start: 'top bottom', end: 'bottom top', scrub: .48
        }
      })
    }

    gsap.from('.service-photo', {
      clipPath: 'inset(0 0 100% 0)', duration: 1.08, ease: 'power3.inOut', clearProps: 'clipPath',
      scrollTrigger: { trigger: '.service-photo', start: 'top 96%', once: true }
    })
    gsap.from('.prices details', {
      y: 24, opacity: 0, stagger: .065, duration: .63, ease: 'power3.out', clearProps: 'opacity,transform',
      scrollTrigger: { trigger: '.prices', start: 'top 93%', once: true }
    })

    gsap.from('.palette', {
      clipPath: 'inset(0 7% 0 7% round 8vw)', ease: 'none',
      scrollTrigger: { trigger: '.palette', start: 'top bottom', end: 'top 36%', scrub: .34 }
    })
    gsap.from('.shade-controls label', {
      scale: .2, opacity: 0, stagger: .062, duration: .56, ease: 'back.out(1.7)', clearProps: 'opacity,transform',
      scrollTrigger: { trigger: '.shade-controls', start: 'top 97%', once: true }
    })

    gsap.from('.idea', {
      yPercent: i => i % 2 ? 19 : 10,
      rotation: i => i % 2 ? 4 : -4, opacity: 0, duration: 1, stagger: .075, ease: 'power3.out',
      clearProps: 'opacity,transform',
      scrollTrigger: { trigger: '.gallery-track', start: 'top 94%', once: true }
    })
    gsap.from('.studio-portrait', {
      clipPath: 'ellipse(5% 8% at 50% 50%)', ease: 'power1.inOut',
      scrollTrigger: { trigger: '.studio', start: 'top 105%', end: 'top 34%', scrub: .3 }
    })
    gsap.from('.studio-copy > :not(h2)', {
      opacity: 0, y: 24, duration: .7, stagger: .095, ease: 'power3.out',
      clearProps: 'opacity,transform',
      scrollTrigger: { trigger: '.studio-copy', start: 'top 87%', once: true }
    })
    gsap.from('.final-mark', {
      yPercent: 55, scale: .94, ease: 'none',
      scrollTrigger: { trigger: '.contacts', start: 'center 75%', end: 'bottom bottom', scrub: .4 }
    })

    const hero = find('.hero')
    const floating = find('.hero-photos')
    if (window.matchMedia('(pointer: fine)').matches) {
      const glide = gsap.quickTo(floating, 'xPercent', { duration: .88, ease: 'power3.out' })
      const lift = gsap.quickTo(floating, 'yPercent', { duration: .88, ease: 'power3.out' })
      function move(e: PointerEvent) {
        if (window.scrollY > hero.offsetHeight / 3) return
        glide(-(e.clientX / hero.offsetWidth) * .65)
        lift(-(e.clientY / hero.offsetHeight) * .83)
      }
      function reset() { glide(0); lift(0) }
      hero.addEventListener('pointermove', move)
      hero.addEventListener('pointerleave', reset)
      return () => {
        hero.removeEventListener('pointermove', move)
        hero.removeEventListener('pointerleave', reset)
      }
    }
  })
  document.fonts.ready.then(() => ScrollTrigger.refresh())
}
