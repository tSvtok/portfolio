import * as THREE from 'three'

/**
 * Tiny "hand-drawn" 3D kit on top of plain Three.js geometry.
 * Every part gets a dark pastel fill (so lines behind it are hidden)
 * plus an outline and a slightly wobbly second outline, like a pen sketch.
 */

export const PASTELS = {
  pink: '#ff9ecf',
  mint: '#9bffd8',
  sun: '#ffe58a',
  lav: '#b9a4ff',
  sky: '#8fd8ff',
} as const

export type Pastel = keyof typeof PASTELS

const FILLS: Record<Pastel, string> = {
  pink: '#2a1622',
  mint: '#0f2a23',
  sun: '#2a2310',
  lav: '#1d1830',
  sky: '#0f2230',
}

export type V3 = [number, number, number]

export interface SketchOptions {
  parent?: THREE.Object3D
  position?: V3
  rotation?: V3
  scale?: number | V3
  /** Dark fill mesh. Set to false to draw only the outline (for accents). */
  fill?: boolean
  /** Wobble amount of the second sketch line. 0 disables it. */
  jitter?: number
  /** EdgesGeometry threshold angle. */
  threshold?: number
  /** Line opacity of the crisp outline. */
  opacity?: number
  name?: string
}

function hash3(x: number, y: number, z: number, seed: number) {
  const s = Math.sin(x * 12.9898 + y * 78.233 + z * 37.719 + seed * 4.1414) * 43758.5453
  return s - Math.floor(s)
}

/** Clone + jitter vertices so shared corners move together. */
function jitterGeometry(geo: THREE.BufferGeometry, amp: number, seed: number) {
  const g = geo.index ? geo.toNonIndexed() : geo.clone()
  const pos = g.attributes.position as THREE.BufferAttribute
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i)
    const y = pos.getY(i)
    const z = pos.getZ(i)
    const kx = Math.round(x * 500) / 500
    const ky = Math.round(y * 500) / 500
    const kz = Math.round(z * 500) / 500
    pos.setXYZ(
      i,
      x + (hash3(kx, ky, kz, seed + 1) - 0.5) * 2 * amp,
      y + (hash3(kx, ky, kz, seed + 2) - 0.5) * 2 * amp,
      z + (hash3(kx, ky, kz, seed + 3) - 0.5) * 2 * amp,
    )
  }
  pos.needsUpdate = true
  return g
}

function applyTransform(obj: THREE.Object3D, opts: SketchOptions) {
  if (opts.position) obj.position.set(...opts.position)
  if (opts.rotation) obj.rotation.set(...opts.rotation)
  if (opts.scale !== undefined) {
    if (typeof opts.scale === 'number') obj.scale.setScalar(opts.scale)
    else obj.scale.set(...opts.scale)
  }
  if (opts.name) obj.name = opts.name
}

export function createSketchKit() {
  const root = new THREE.Group()
  root.name = 'sketch-root'
  const disposables: { dispose(): void }[] = []
  const fills = new Map<Pastel, THREE.MeshBasicMaterial>()
  const solids = new Map<Pastel, THREE.MeshBasicMaterial>()
  const lines = new Map<string, THREE.LineBasicMaterial>()
  let seedCounter = 1

  const track = <T extends { dispose(): void }>(item: T): T => {
    disposables.push(item)
    return item
  }

  const fillMat = (color: Pastel) => {
    let m = fills.get(color)
    if (!m) {
      m = track(new THREE.MeshBasicMaterial({
        color: FILLS[color],
        side: THREE.DoubleSide,
        polygonOffset: true,
        polygonOffsetFactor: 1,
        polygonOffsetUnits: 1,
      }))
      fills.set(color, m)
    }
    return m
  }

  const solidMat = (color: Pastel) => {
    let m = solids.get(color)
    if (!m) {
      m = track(new THREE.MeshBasicMaterial({ color: PASTELS[color] }))
      solids.set(color, m)
    }
    return m
  }

  const lineMat = (color: Pastel, opacity: number) => {
    const key = `${color}:${opacity.toFixed(2)}`
    let m = lines.get(key)
    if (!m) {
      m = track(new THREE.LineBasicMaterial({ color: PASTELS[color], transparent: opacity < 1, opacity }))
      lines.set(key, m)
    }
    return m
  }

  /** Outlined, filled part from any geometry. */
  function part(geometry: THREE.BufferGeometry, color: Pastel, opts: SketchOptions = {}): THREE.Group {
    track(geometry)
    const group = new THREE.Group()
    applyTransform(group, opts)
    const withFill = opts.fill !== false
    const threshold = opts.threshold ?? 26

    if (withFill) {
      group.add(new THREE.Mesh(geometry, fillMat(color)))
    }

    const edges = track(new THREE.EdgesGeometry(geometry, threshold))
    group.add(new THREE.LineSegments(edges, lineMat(color, opts.opacity ?? 0.95)))

    const amp = opts.jitter ?? 0.02
    if (withFill && amp > 0) {
      const seed = seedCounter++
      const jg = jitterGeometry(geometry, amp, seed)
      const jedges = track(new THREE.EdgesGeometry(jg, threshold))
      jg.dispose()
      group.add(new THREE.LineSegments(jedges, lineMat(color, 0.42)))
    }

    ;(opts.parent ?? root).add(group)
    return group
  }

  const box = (w: number, h: number, d: number, color: Pastel, opts?: SketchOptions) =>
    part(new THREE.BoxGeometry(w, h, d), color, opts)

  const cylinder = (rTop: number, rBottom: number, h: number, seg: number, color: Pastel, opts?: SketchOptions) =>
    part(new THREE.CylinderGeometry(rTop, rBottom, h, seg), color, opts)

  const cone = (r: number, h: number, seg: number, color: Pastel, opts?: SketchOptions) =>
    part(new THREE.ConeGeometry(r, h, seg), color, opts)

  const sphere = (r: number, color: Pastel, opts?: SketchOptions) =>
    part(new THREE.SphereGeometry(r, 10, 7), color, { threshold: 30, ...opts })

  const torus = (r: number, tube: number, color: Pastel, opts?: SketchOptions) =>
    part(new THREE.TorusGeometry(r, tube, 6, 14), color, opts)

  const plane = (w: number, h: number, color: Pastel, opts?: SketchOptions) =>
    part(new THREE.PlaneGeometry(w, h, 1, 1), color, { threshold: 1, jitter: 0.03, ...opts })

  /** A solid pastel tube following a smooth curve. Used for stems, steam, scribbles. */
  function stroke(points: V3[], radius: number, color: Pastel, opts: SketchOptions & { segments?: number } = {}): THREE.Group {
    const curve = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p)))
    const geo = track(new THREE.TubeGeometry(curve, opts.segments ?? 20, radius, 5, false))
    const mesh = new THREE.Mesh(geo, solidMat(color))
    const group = new THREE.Group()
    applyTransform(group, opts)
    group.add(mesh)
    ;(opts.parent ?? root).add(group)
    return group
  }

  /** A small solid pastel dot. */
  function dot(position: V3, radius: number, color: Pastel, parent?: THREE.Object3D): THREE.Group {
    const geo = track(new THREE.SphereGeometry(radius, 8, 6))
    const mesh = new THREE.Mesh(geo, solidMat(color))
    const group = new THREE.Group()
    group.position.set(...position)
    group.add(mesh)
    ;(parent ?? root).add(group)
    return group
  }

  /** Empty pivot group (for hinges and animated parts). */
  function pivot(opts: SketchOptions = {}): THREE.Group {
    const group = new THREE.Group()
    applyTransform(group, opts)
    ;(opts.parent ?? root).add(group)
    return group
  }

  function dispose() {
    root.removeFromParent()
    root.clear()
    for (const d of disposables) d.dispose()
    disposables.length = 0
    fills.clear()
    solids.clear()
    lines.clear()
  }

  return { root, part, box, cylinder, cone, sphere, torus, plane, stroke, dot, pivot, dispose }
}

export type SketchKit = ReturnType<typeof createSketchKit>

/** Frame-rate independent smoothing. */
export function damp(current: number, target: number, lambda: number, dt: number) {
  return current + (target - current) * (1 - Math.exp(-lambda * dt))
}

export function easeOutBack(t: number) {
  const c1 = 1.70158
  const c3 = c1 + 1
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2)
}

export function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3)
}
