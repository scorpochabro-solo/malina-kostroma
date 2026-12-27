import {
  Color, OrthographicCamera, Scene, SRGBColorSpace, TextureLoader, WebGLRenderer
} from 'three'
import { gsap } from 'gsap'
import { motion } from './ui'
import { makeJar } from './packaging'

export async function createModel(canvas: HTMLCanvasElement, value: string) {
  const box = canvas.parentElement!
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'low-power' })
  if (!context) throw new Error('В этом браузере нет WebGL 2')
  const label = await new TextureLoader().loadAsync(import.meta.env.BASE_URL + 'images/label.webp')
  label.colorSpace = SRGBColorSpace
  const renderer = new WebGLRenderer({ canvas, context, antialias: true, alpha: true })
  renderer.setClearColor(0, 0)
  renderer.debug.onShaderError = (gl, program, vertex, fragment) => {
    throw new Error([gl.getProgramInfoLog(program), gl.getShaderInfoLog(vertex), gl.getShaderInfoLog(fragment)].join(' '))
  }
  label.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 4)
  const camera = new OrthographicCamera(-2.5, 2.5, 2.5, -2.5, .1, 50)
  camera.position.z = 9
  const scene = new Scene()
  const tint = new Color(value)
  const { body, lid } = makeJar(label, tint)
  scene.add(body, lid)
  const pose = { opening: 1, yaw: 0, tilt: 0, roll: 0, spin: 0 }
  let visible = false
  let lost = false
  let angle = 0

  function compose(open: number, yaw: number, tilt: number, roll: number, t: number) {
    const lift = Math.sin(t * 1.08) * .043
    const sway = Math.sin(t * .81) * .03
    const split = open ** 1.6
    body.position.set(-.23 * split, -.14 - .59 * open + lift, 0)
    body.rotation.set(.28 + open * .21 + tilt + sway, yaw, -.055 - .14 * open + roll + sway, 'ZXY')
    lid.rotation.copy(body.rotation)
    lid.position.set(0, .665 + open * 1.55, 0).applyEuler(body.rotation).add(body.position)
    lid.position.x += .32 * split
    lid.position.y += split * (.32 - lift * 1.6)
    lid.position.z -= split * 1.23
    lid.rotation.x -= split * .23
    lid.rotation.z += split * (.42 - sway)
    lid.rotation.y -= open * 4.7
    renderer.render(scene, camera)
  }

  function paint() {
    if (lost || document.hidden) return
    const t = motion.matches ? 0 : gsap.ticker.time
    compose(pose.opening, pose.yaw + pose.spin, pose.tilt, pose.roll, t)
  }

  function frame(w: number, h: number, density: number) {
    const unit = Math.min(w / 4.46, h / 5.18)
    camera.left = -w / (2 * unit)
    camera.right = -camera.left
    camera.bottom = -h / (2 * unit)
    camera.top = -camera.bottom
    camera.updateProjectionMatrix()
    renderer.setSize(Math.round(w * density), Math.round(h * density), false)
  }

  function resize() {
    const { clientWidth: w, clientHeight: h } = box
    if (!w || !h) return
    frame(w, h, Math.min(Math.max(window.devicePixelRatio || 1, 1.3), 2, Math.sqrt(1460000 / (w * h))))
    paint()
  }

  function draw() {
    if (visible && !document.querySelector('dialog[open]')) paint()
  }
  function activity() {
    gsap.ticker.remove(draw)
    if (visible && !lost && !document.hidden && !motion.matches) gsap.ticker.add(draw)
    if (visible) paint()
  }
  const inView = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    activity()
  })

  await renderer.compileAsync(scene, camera)
  resize()
  box.dataset.status = 'ready'
  inView.observe(box)
  new ResizeObserver(resize).observe(box)
  document.addEventListener('visibilitychange', activity)
  motion.addEventListener('change', activity)
  canvas.addEventListener('webglcontextlost', e => {
    e.preventDefault()
    lost = true
    box.dataset.status = 'unavailable'
    activity()
  })
  canvas.addEventListener('webglcontextrestored', () => {
    lost = false
    resize()
    box.dataset.status = 'ready'
    activity()
  })
  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    gsap.fromTo(pose, { opening: 0 }, {
      opening: 1, ease: 'power1.inOut',
      scrollTrigger: { trigger: '.palette', start: 'top 96%', end: 'top 24%', scrub: .43 }
    })
    return () => { pose.opening = 1; paint() }
  })

  let drag: { id: number, x: number, angle: number } | null = null
  function rotate(degrees: number) {
    angle = Math.max(-180, Math.min(180, degrees))
    canvas.setAttribute('aria-valuenow', String(Math.round(angle)))
    canvas.setAttribute('aria-valuetext', Math.round(angle) + '°')
    gsap.to(pose, {
      yaw: angle * Math.PI / 180, duration: motion.matches ? 0 : .18,
      ease: 'power2.out', overwrite: 'auto', onUpdate: motion.matches ? paint : undefined
    })
  }
  canvas.setAttribute('role', 'slider')
  canvas.setAttribute('aria-label', 'Поворот баночки Malina')
  canvas.setAttribute('aria-valuemin', '-180')
  canvas.setAttribute('aria-valuemax', '180')
  canvas.setAttribute('aria-valuenow', '0')
  canvas.tabIndex = 0
  canvas.addEventListener('keydown', e => {
    const controls: Record<string, number> = {
      ArrowLeft: angle - 15, ArrowRight: angle + 15, ArrowDown: angle - 15, ArrowUp: angle + 15,
      Home: -180, End: 180, Escape: 0, Enter: 0
    }
    if (!Object.hasOwn(controls, e.key)) return
    e.preventDefault()
    rotate(controls[e.key])
  })
  canvas.addEventListener('pointerdown', e => {
    if (!e.isPrimary || e.button !== 0) return
    drag = { id: e.pointerId, x: e.clientX, angle }
    canvas.setPointerCapture(e.pointerId)
  })
  canvas.addEventListener('pointermove', e => {
    if (drag?.id === e.pointerId) {
      rotate(drag.angle + (e.clientX - drag.x) / canvas.clientWidth * 360)
    } else if (e.pointerType === 'mouse' && !motion.matches) {
      gsap.to(pose, {
        tilt: (.5 - e.offsetY / canvas.clientHeight) * .17,
        roll: (e.offsetX / canvas.clientWidth - .5) * .1,
        ease: 'power2.out', duration: .6, overwrite: 'auto'
      })
    }
  })
  canvas.addEventListener('lostpointercapture', () => { drag = null })
  canvas.addEventListener('pointerleave', () => {
    gsap.to(pose, { tilt: 0, roll: 0, duration: .6, ease: 'power2.out', overwrite: 'auto' })
  })
  canvas.addEventListener('dblclick', () => rotate(0))

  return {
    setColor(hex: string) {
      const { r, g, b } = new Color(hex)
      gsap.to(tint, { r, g, b, duration: motion.matches ? 0 : .55, ease: 'power2.inOut', overwrite: true,
        onUpdate: motion.matches ? paint : undefined })
      rotate(0)
      if (!motion.matches) {
        gsap.fromTo(pose, { spin: -.38 }, { spin: 0, duration: .85, ease: 'back.out(1.6)', overwrite: 'auto' })
      }
    },
    stamp(ctx: CanvasRenderingContext2D, hex: string) {
      if (lost) return false
      // Render a square front view at the chosen colour, independent of drag and scroll.
      const prev = tint.clone()
      try {
        tint.set(hex)
        frame(1000, 1000, 1)
        compose(1, 0, 0, 0, 0)
        ctx.drawImage(canvas, 100, 100, 1000, 1000)
        return true
      } finally {
        tint.copy(prev)
        resize()
      }
    }
  }
}
