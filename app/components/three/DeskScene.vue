<script setup lang="ts">
import * as THREE from 'three'
import type { Pastel } from '~/data/portfolio'
import type { V3 } from '~/utils/sketch3d'

const props = defineProps<{ active: boolean; compact: boolean }>()

const kit = useSketchKit()
const reduced = useReducedMotion()

const floaters: { obj: THREE.Object3D; base: number; amp: number; phase: number }[] = []
let lid: THREE.Group | null = null
let ghost: THREE.Group | null = null

// ---------- desk mat ----------
kit.plane(4.9, 3.1, 'sky', { position: [0, 0, 0], rotation: [-Math.PI / 2, 0, 0], opacity: 0.85, jitter: 0.03 })

// ---------- laptop ----------
const laptop = kit.pivot({ position: [-0.55, 0, 0.12], rotation: [0, 0.3, 0] })
kit.box(1.72, 0.08, 1.16, 'mint', { parent: laptop, position: [0, 0.06, 0] })

const rows = props.compact ? 2 : 3
for (let r = 0; r < rows; r++) {
  kit.box(1.26, 0.014, 0.045, 'mint', {
    parent: laptop, position: [0, 0.105, -0.28 + r * 0.11], fill: false, jitter: 0,
  })
}
kit.box(0.46, 0.014, 0.3, 'mint', { parent: laptop, position: [0, 0.105, 0.34], fill: false, jitter: 0 })

lid = kit.pivot({ parent: laptop, position: [0, 0.08, -0.56] })
lid.rotation.x = -0.24
kit.box(1.72, 1.06, 0.07, 'pink', { parent: lid, position: [0, 0.53, 0] })

const bars: [number, number, Pastel][] = props.compact
  ? [[0.95, 0.8, 'mint'], [0.62, 0.64, 'sun'], [1.05, 0.48, 'lav']]
  : [
      [0.95, 0.86, 'mint'],
      [0.62, 0.73, 'sun'],
      [1.12, 0.6, 'lav'],
      [0.5, 0.47, 'sky'],
      [0.85, 0.34, 'pink'],
    ]
for (const [w, y, color] of bars) {
  kit.box(w, 0.045, 0.02, color, { parent: lid, position: [-0.64 + w / 2, y, 0.045], jitter: 0, threshold: 1 })
}

// ---------- notebook ----------
const notebook = kit.pivot({ position: [1.18, 0, 0.5], rotation: [0, -0.3, 0] })
kit.box(0.95, 0.075, 1.2, 'sun', { parent: notebook, position: [0, 0.06, 0] })
kit.box(0.86, 0.03, 1.09, 'sun', { parent: notebook, position: [0.03, 0.105, 0], opacity: 0.65 })
for (let i = 0; i < 4; i++) {
  kit.torus(0.035, 0.014, 'sun', {
    parent: notebook, position: [-0.4, 0.1, -0.42 + i * 0.28], rotation: [0, Math.PI / 2, 0], jitter: 0,
  })
}
kit.box(0.07, 0.012, 0.75, 'pink', { parent: notebook, position: [0.25, 0.125, 0.18], jitter: 0 })
kit.stroke([[-0.3, 0.13, -0.22], [-0.05, 0.135, -0.24], [0.14, 0.13, -0.21]], 0.013, 'pink', { parent: notebook, segments: 6 })
kit.stroke([[-0.3, 0.13, -0.02], [-0.12, 0.135, -0.04], [0.05, 0.13, -0.02]], 0.013, 'mint', { parent: notebook, segments: 6 })
if (!props.compact) {
  kit.stroke([[-0.3, 0.13, 0.18], [-0.08, 0.135, 0.16], [0.1, 0.13, 0.18]], 0.013, 'sky', { parent: notebook, segments: 6 })
}

// ---------- plant ----------
const plant = kit.pivot({ position: [1.62, 0, -0.55] })
kit.cylinder(0.25, 0.19, 0.4, 8, 'pink', { parent: plant, position: [0, 0.2, 0], threshold: 20 })
kit.cylinder(0.28, 0.28, 0.07, 8, 'pink', { parent: plant, position: [0, 0.42, 0], threshold: 20 })
kit.stroke([[0, 0.44, 0], [0.02, 0.66, 0.01], [-0.02, 0.9, 0]], 0.022, 'mint', { parent: plant, segments: 8 })

type Leaf = { pos: V3; rotZ: number; s: number }
const leaves: Leaf[] = props.compact
  ? [
      { pos: [-0.17, 0.78, 0], rotZ: 0.55, s: 1.05 },
      { pos: [0.17, 0.84, 0], rotZ: -0.55, s: 1.05 },
      { pos: [0, 1.02, 0], rotZ: 0, s: 1 },
    ]
  : [
      { pos: [-0.22, 0.76, 0], rotZ: 0.6, s: 1.05 },
      { pos: [0.22, 0.8, 0], rotZ: -0.6, s: 1.05 },
      { pos: [-0.12, 0.94, 0], rotZ: 0.28, s: 0.95 },
      { pos: [0.13, 1.0, 0], rotZ: -0.24, s: 0.95 },
      { pos: [0, 1.13, 0], rotZ: 0, s: 0.9 },
    ]
leaves.forEach((leaf, i) => {
  const g = kit.sphere(0.2, 'mint', { parent: plant, position: leaf.pos, rotation: [0, 0, leaf.rotZ], scale: [leaf.s, 0.36 * leaf.s, 0.62 * leaf.s] })
  if (!props.compact && i % 2 === 0) floaters.push({ obj: g, base: leaf.pos[1], amp: 0.018, phase: i })
})

// ---------- mug ----------
const mug = kit.pivot({ position: [-1.78, 0, 0.78] })
kit.cylinder(0.23, 0.2, 0.38, 10, 'lav', { parent: mug, position: [0, 0.19, 0], threshold: 20 })
kit.cylinder(0.2, 0.2, 0.02, 10, 'lav', { parent: mug, position: [0, 0.385, 0], jitter: 0 })
kit.torus(0.12, 0.035, 'lav', { parent: mug, position: [0.25, 0.2, 0], rotation: [0, Math.PI / 2, 0], jitter: 0 })
if (!props.compact) {
  const steam1 = kit.stroke([[0, 0.48, 0], [0.06, 0.6, 0], [-0.04, 0.72, 0], [0.03, 0.84, 0]], 0.014, 'sky', { parent: mug, segments: 14 })
  const steam2 = kit.stroke([[0.13, 0.5, 0], [0.18, 0.6, 0], [0.1, 0.7, 0]], 0.012, 'sky', { parent: mug, segments: 10 })
  floaters.push({ obj: steam1, base: 0, amp: 0.025, phase: 0.4 })
  floaters.push({ obj: steam2, base: 0, amp: 0.025, phase: 2.1 })
}

// ---------- pencil ----------
if (!props.compact) {
  const pencil = kit.pivot({ position: [0.25, 0.09, 1.12], rotation: [0, 0.2, 0] })
  const along = kit.pivot({ parent: pencil, rotation: [0, 0, Math.PI / 2] })
  kit.cylinder(0.05, 0.05, 0.72, 6, 'sun', { parent: along, position: [0, 0.02, 0], jitter: 0.01, threshold: 20 })
  kit.cone(0.05, 0.15, 6, 'pink', { parent: along, position: [0, 0.455, 0], jitter: 0, threshold: 20 })
  kit.cylinder(0.052, 0.052, 0.07, 6, 'pink', { parent: along, position: [0, -0.37, 0], jitter: 0, threshold: 20 })
}

// ---------- floating dots on desktop ----------
if (!props.compact) {
  const dots: [V3, Pastel][] = [
    [[-1.95, 1.8, -0.4], 'pink'],
    [[1.98, 1.95, 0.1], 'sun'],
    [[-0.25, 2.05, -0.9], 'lav'],
  ]
  dots.forEach(([pos, color], i) => {
    const g = kit.dot(pos, 0.06, color)
    floaters.push({ obj: g, base: pos[1], amp: 0.12, phase: i * 1.7 })
  })
}

// ghost sketch line that gently sways behind the desk
ghost = kit.pivot({ position: [0, 1.55, -1.25] })
kit.stroke([[-2.3, 0.2, 0], [-1.2, 0.42, 0], [0, 0.18, 0], [1.2, 0.44, 0], [2.3, 0.16, 0]], 0.012, 'sky', { parent: ghost, segments: 24 })

const INTRO = 3.6
useOnDemandLoop(() => props.active, () => reduced.value, (_dt, t) => {
  // The desk breathes for a moment after it appears, then rests.
  const k = Math.max(0, Math.min(1, (INTRO - t) / 1.4))
  if (lid) lid.rotation.x = -0.24 + Math.sin(t * 0.8) * 0.022 * k
  for (const f of floaters) f.obj.position.y = f.base + Math.sin(t * 1.25 + f.phase) * f.amp * k
  if (ghost) ghost.rotation.z = Math.sin(t * 0.5) * 0.015 * k
  return t < INTRO
})
</script>

<template>
  <TresPerspectiveCamera :position="[0, 2.85, 7.2]" :fov="34" :near="0.1" :far="40" :look-at="[0, 0.5, 0]" />
  <primitive :object="kit.root" />
</template>
