import {
  BufferGeometry, CatmullRomCurve3, Color, Float32BufferAttribute, Group,
  LatheGeometry, Mesh, ShaderMaterial, Texture, TubeGeometry, Vector2, Vector3
} from 'three'
import fragmentShader from './finish.glsl?raw'

const vertexShader = `
  varying vec2 vUV;
  varying vec3 vNormalView;
  varying vec3 vPosition;
  varying vec3 vLocal;
  void main() {
    vLocal = position;
    vPosition = (modelViewMatrix * vec4(position, 1.)).xyz;
    vNormalView = normalMatrix * normal;
    vUV = uv;
    gl_Position = projectionMatrix * vec4(vPosition, 1.);
  }`

type Profile = [number, number][]
const tau = Math.PI * 2

// Each pair gives radius and height. The UV seam faces the back of the jar.
function turn(profile: Profile) {
  return new LatheGeometry(profile.map(([r, h]) => new Vector2(r, h)), 160, -Math.PI)
}

function screwThread() {
  const helix = []
  for (let i = 0; i <= 160; i++) {
    const t = i / 160
    const a = 2.15 * tau * t
    const radius = 1.214 - .048 * Math.pow(2 * t - 1, 24)
    helix.push(new Vector3(-Math.sin(a) * radius, .367 + t * .218, -Math.cos(a) * radius))
  }
  return new TubeGeometry(new CatmullRomCurve3(helix), 220, 0.036, 12, false)
}

// A raised meniscus and spiral left by a brush. Neighbouring wedges share their
// vertices so the softbox glints travel continuously over the gel.
function gelSurface() {
  const segments = 152
  const bands = 64
  const points = [0, .60, 0]
  const triangles: number[] = []
  const index = (i: number, j: number) => i === 0 ? 0 : 1 + (i - 1) * segments + (j % segments)
  for (let i = 1; i <= bands; i++) {
    const r = i / bands
    for (let j = 0; j < segments; j++) {
      const angle = j * tau / segments
      const x = r * Math.sin(angle)
      const z = r * Math.cos(angle)
      const wave = Math.sin(angle * 2 + r * 9 + .32)
      const height = .54 + .06 * Math.exp(-r * r * 24)
        + .033 * wave * Math.sin(Math.PI * r) + .043 * Math.pow(r, 18)
      points.push(x * 1.133, height, z * 1.133)
      triangles.push(index(i - 1, j), index(i, j), index(i, j + 1))
      if (i > 1) triangles.push(index(i - 1, j), index(i, j + 1), index(i - 1, j + 1))
    }
  }
  const geo = new BufferGeometry()
  geo.setAttribute('position', new Float32BufferAttribute(points, 3))
  geo.setIndex(triangles)
  geo.computeVertexNormals()
  return geo
}

export function makeJar(texture: Texture, tint: Color) {
  const body = new Group()
  const lid = new Group()
  function material(kind: number) {
    return new ShaderMaterial({
      vertexShader, fragmentShader,
      uniforms: {
        uColor: { value: tint },
        uFinish: { value: kind },
        uLabel: { value: texture },
      }
    })
  }
  const resin = material(0)
  const metal = material(1)
  const paper = material(2)
  const gel = material(3)
  const enamel = material(4)
  const inner = material(5)
  function lathe(group: Group, profile: Profile, finish: ShaderMaterial) {
    group.add(new Mesh(turn(profile), finish))
  }

  lathe(body, [
    [0, -.81], [1.01, -.81], [1.14, -.86], [1.248, -.875], [1.305, -.86],
    [1.351, -.823], [1.375, -.78], [1.38, -.746], [1.38, -.69],
    [1.38, .135], [1.38, .174], [1.372, .228], [1.352, .258],
    [1.32, .282], [1.275, .296], [1.217, .303], [1.205, .32], [1.205, .585],
    [1.202, .624], [1.189, .646], [1.164, .655], [1.14, .646], [1.129, .624],
    [1.128, .56], [1.128, -.57], [1.10, -.613], [0, -.613],
  ], resin)
  lathe(body, [[1.38, -.681], [1.384, -.678], [1.384, .136], [1.38, .14]], paper)
  lathe(body, [[1.379, -.727], [1.383, -.722], [1.383, -.704], [1.379, -.70]], metal)
  lathe(body, [[1.378, .156], [1.383, .161], [1.383, .18], [1.377, .185]], metal)
  body.add(new Mesh(screwThread(), resin))
  body.add(new Mesh(gelSurface(), gel))

  // The cover has a hollow inner wall, rolled rim and a separate metallic bevel.
  lathe(lid, [
    [1.29, -.352], [1.343, -.352], [1.371, -.333], [1.388, -.297],
    [1.39, -.265], [1.391, -.22], [1.391, .215], [1.389, .251], [1.382, .275],
    [1.364, .311], [1.327, .338], [1.28, .349], [1.21, .353],
    [.95, .355], [0, .355],
  ], enamel)
  lathe(lid, [
    [1.375, -.34], [1.389, -.32], [1.397, -.30], [1.397, -.239],
    [1.392, -.226], [1.385, -.223],
  ], metal)
  lathe(lid, [
    [0, .207], [1.238, .207], [1.266, .184], [1.266, -.319],
    [1.275, -.346], [1.301, -.352],
  ], inner)
  lathe(lid, [[1.165, .353], [1.16, .364], [1.136, .364], [1.131, .353]], metal)
  return { body, lid }
}
