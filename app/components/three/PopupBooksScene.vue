<script setup lang="ts">
import * as THREE from 'three'
import type { Pastel } from '~/data/portfolio'

const props = defineProps<{ active: boolean; compact: boolean; opened: [boolean, boolean] }>()
const emit = defineEmits<{ toggle: [index: number] }>()

const kit = useSketchKit()
const reduced = useReducedMotion()

const FOLDED = 1.45

interface Book {
  index: number
  group: THREE.Group
  pop: THREE.Group
  bars: THREE.Group[]
  baseYaw: number
  phase: number
  a: number
  v: number
}
const books: Book[] = []

function buildBook(index: number, color: Pastel, baseX: number, baseYaw: number, decorate: (book: THREE.Group, pop: THREE.Group, bars: THREE.Group[]) => void) {
  const book = kit.pivot({ position: [baseX, 0, 0.15], rotation: [0, baseYaw, 0] })
  // base card and inner page border
  kit.box(2.15, 0.08, 1.5, color, { parent: book, position: [0, 0.05, 0.05] })
  kit.box(1.88, 0.02, 1.24, color, { parent: book, position: [0, 0.1, 0.1], fill: false, jitter: 0, threshold: 1 })
  // spine strip
  kit.box(0.07, 0.13, 1.36, color, { parent: book, position: [-1.04, 0.08, 0.05], jitter: 0 })

  const pop = kit.pivot({ parent: book, position: [0, 0.1, -0.52] })
  pop.rotation.x = FOLDED
  kit.box(1.9, 1.15, 0.05, color, { parent: pop, position: [0, 0.575, 0] })

  const bars: THREE.Group[] = []
  decorate(book, pop, bars)

  books.push({ index, group: book, pop, bars, baseYaw, phase: index * 1.9, a: 1, v: 0 })
}

// ---------- youCode: a growing chart and a checked badge ----------
buildBook(0, 'pink', -1.42, 0.14, (_book, pop, bars) => {
  kit.box(1.3, 0.06, 0.03, 'mint', { parent: pop, position: [-0.15, 1.01, 0.045], jitter: 0, threshold: 1 })
  kit.torus(0.11, 0.035, 'mint', { parent: pop, position: [0.72, 1.01, 0.045], jitter: 0 })
  kit.box(1.14, 0.035, 0.035, 'mint', { parent: pop, position: [-0.15, 0.22, 0.05], jitter: 0, threshold: 1 })

  const heights = [0.3, 0.48, 0.68]
  heights.forEach((h, k) => {
    const pivot = kit.pivot({ parent: pop, position: [-0.55 + k * 0.4, 0.24, 0.05] })
    const color: Pastel = k === 1 ? 'mint' : k === 2 ? 'sun' : 'pink'
    kit.box(0.28, h, 0.045, color, { parent: pivot, position: [0, h / 2, 0], jitter: 0.01, threshold: 1 })
    bars.push(pivot)
  })
  kit.dot([0.55, 0.72, 0.07], 0.05, 'sun', pop)
  kit.dot([0.68, 0.57, 0.07], 0.035, 'sky', pop)
})

// ---------- Bssahty: a map pin, two chat bubbles and an event card ----------
buildBook(1, 'mint', 1.42, -0.14, (_book, pop) => {
  kit.sphere(0.14, 'pink', { parent: pop, position: [-0.54, 0.82, 0.07], jitter: 0 })
  kit.cone(0.13, 0.3, 8, 'pink', { parent: pop, position: [-0.54, 0.62, 0.07], rotation: [0, 0, Math.PI], jitter: 0.01, threshold: 20 })

  kit.box(0.66, 0.26, 0.045, 'sky', { parent: pop, position: [0.16, 0.9, 0.05] })
  kit.box(0.42, 0.035, 0.02, 'sky', { parent: pop, position: [0.08, 0.9, 0.08], jitter: 0, threshold: 1 })
  kit.box(0.52, 0.22, 0.045, 'sun', { parent: pop, position: [0.32, 0.6, 0.05] })
  kit.box(0.3, 0.03, 0.02, 'sun', { parent: pop, position: [0.26, 0.6, 0.08], jitter: 0, threshold: 1 })

  kit.box(0.44, 0.36, 0.045, 'lav', { parent: pop, position: [-0.54, 0.32, 0.05] })
  kit.box(0.44, 0.07, 0.02, 'lav', { parent: pop, position: [-0.54, 0.47, 0.08], jitter: 0, threshold: 1 })
  kit.dot([-0.62, 0.28, 0.085], 0.035, 'lav', pop)
  kit.dot([-0.46, 0.28, 0.085], 0.035, 'lav', pop)
})

function applyInstant(i: number, open: boolean) {
  const b = books[i]
  if (!b) return
  b.a = open ? 1 : 0
  b.v = 0
  b.pop.rotation.x = FOLDED * (1 - b.a)
  for (const bar of b.bars) bar.scale.y = Math.max(0.04, b.a)
}

let animUntil = 0

function poseBook(b: Book, t: number, rest: boolean) {
  b.pop.rotation.x = FOLDED * (1 - b.a)
  for (const bar of b.bars) bar.scale.y = Math.max(0.04, Math.min(1.25, b.a))
  b.group.rotation.y = rest ? b.baseYaw : b.baseYaw + Math.sin(t * 0.5 + b.phase) * 0.05
  b.group.position.y = rest ? 0 : Math.sin(t * 1.1 + b.phase) * 0.018 + (1 - Math.min(1, Math.max(0, b.a))) * 0.04
}

const { invalidate, now, loop } = useOnDemandLoop(() => props.active, () => reduced.value, (dt, t) => {
  if (t >= animUntil) {
    for (const b of books) {
      b.a = props.opened[b.index] ? 1 : 0
      b.v = 0
      poseBook(b, t, true)
    }
    return false
  }
  for (const b of books) {
    const target = props.opened[b.index] ? 1 : 0
    // spring towards the target: a small overshoot makes the page "pop".
    b.v += ((target - b.a) * 110 - b.v * 15) * dt
    b.a += b.v * dt
    poseBook(b, t, false)
  }
  return true
})

// A click (or prop change) starts a short spring animation. Reduced motion jumps at once.
watch(() => props.opened, (val) => {
  if (reduced.value) {
    val.forEach((open, i) => applyInstant(i, open))
    return
  }
  animUntil = now() + 1.9
  invalidate()
}, { deep: true })
</script>

<template>
  <TresPerspectiveCamera
    :position="compact ? [0, 2.5, 6.6] : [0, 2.35, 6.4]"
    :fov="32"
    :near="0.1"
    :far="40"
    :look-at="[0, 0.5, 0]"
  />
  <primitive :object="kit.root" />
  <!-- invisible tap targets, one per pop-up page -->
  <TresMesh
    v-for="b in books"
    :key="b.index"
    :position="[b.group.position.x, 0.5, 0.9]"
    @click="emit('toggle', b.index)"
  >
    <TresPlaneGeometry :args="[2.05, 1.3]" />
    <TresMeshBasicMaterial :transparent="true" :opacity="0" :depth-write="false" />
  </TresMesh>
</template>
