<script setup lang="ts">
import * as THREE from 'three'
import { damp } from '~/utils/sketch3d'

const props = defineProps<{ active: boolean; compact: boolean; selected: number }>()
const emit = defineEmits<{ select: [index: number] }>()

const kit = useSketchKit()
const reduced = useReducedMotion()

interface Tool {
  index: number
  group: THREE.Group
  baseY: number
  phase: number
  sel: number
}
const tools: Tool[] = []

function makePencil(g: THREE.Group) {
  const along = kit.pivot({ parent: g, rotation: [0, 0, 0.42] })
  const axis = kit.pivot({ parent: along, rotation: [0, 0, Math.PI / 2] })
  kit.cylinder(0.085, 0.085, 0.95, 6, 'pink', { parent: axis, threshold: 20 })
  kit.cone(0.085, 0.2, 6, 'pink', { parent: axis, position: [0, 0.575, 0], threshold: 20 })
  kit.cylinder(0.055, 0.055, 0.04, 6, 'pink', { parent: axis, position: [0, 0.69, 0], jitter: 0 })
  kit.cylinder(0.088, 0.088, 0.1, 6, 'pink', { parent: axis, position: [0, -0.52, 0], threshold: 20 })
}

function makeEraser(g: THREE.Group) {
  kit.box(0.86, 0.34, 0.5, 'mint', { parent: g })
  kit.box(0.42, 0.385, 0.55, 'mint', { parent: g, position: [-0.08, 0, 0] })
}

function makeBrush(g: THREE.Group) {
  const axis = kit.pivot({ parent: g, rotation: [0, 0, Math.PI / 2 + 0.25] })
  kit.cylinder(0.055, 0.045, 0.8, 8, 'lav', { parent: axis, position: [0, -0.2, 0], threshold: 20 })
  kit.cylinder(0.082, 0.065, 0.2, 8, 'lav', { parent: axis, position: [0, 0.3, 0], threshold: 20 })
  kit.cone(0.14, 0.34, 8, 'lav', { parent: axis, position: [0, 0.57, 0], threshold: 20 })
}

function makeCalculator(g: THREE.Group) {
  kit.box(0.58, 0.86, 0.16, 'sky', { parent: g })
  kit.box(0.44, 0.2, 0.03, 'sky', { parent: g, position: [0, 0.24, 0.09], jitter: 0, threshold: 1 })
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 3; c++) {
      kit.box(0.1, 0.09, 0.03, 'sky', {
        parent: g, position: [-0.15 + c * 0.15, -0.04 - r * 0.17, 0.09],
        jitter: 0, threshold: 1, fill: false,
      })
    }
  }
}

function makeGear(g: THREE.Group) {
  const face = kit.pivot({ parent: g, rotation: [Math.PI / 2, 0, 0] })
  kit.cylinder(0.33, 0.33, 0.14, 8, 'sun', { parent: face, threshold: 20 })
  kit.cylinder(0.15, 0.15, 0.17, 8, 'sun', { parent: face, jitter: 0, threshold: 20 })
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3
    kit.box(0.16, 0.13, 0.13, 'sun', {
      parent: face,
      position: [Math.cos(a) * 0.39, 0, Math.sin(a) * 0.39],
      rotation: [0, -a, 0],
      jitter: 0.012,
    })
  }
}

function makeScissors(g: THREE.Group) {
  kit.torus(0.15, 0.04, 'pink', { parent: g, position: [-0.42, 0.2, 0], jitter: 0 })
  kit.torus(0.15, 0.04, 'pink', { parent: g, position: [-0.42, -0.2, 0], jitter: 0 })
  kit.box(0.82, 0.1, 0.06, 'pink', { parent: g, position: [0.13, 0.08, 0.03], rotation: [0, 0, 0.3] })
  kit.box(0.82, 0.1, 0.06, 'pink', { parent: g, position: [0.13, -0.08, -0.03], rotation: [0, 0, -0.3] })
  kit.cylinder(0.045, 0.045, 0.18, 8, 'pink', { parent: g, rotation: [Math.PI / 2, 0, 0], jitter: 0 })
}

const builders = [makePencil, makeEraser, makeBrush, makeCalculator, makeGear, makeScissors]
const baseYaw = [0.1, -0.3, 0.12, -0.28, 0.1, 0]
const xs = props.compact ? [-1.02, 0, 1.02] : [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5]

const items = kit.pivot()
const count = props.compact ? 3 : 6
for (let i = 0; i < count; i++) {
  const g = new THREE.Group()
  g.position.set(xs[i]!, 0, 0)
  g.rotation.y = baseYaw[i]!
  items.add(g)
  builders[i]!(g)
  tools.push({ index: i, group: g, baseY: 0, phase: i * 1.3, sel: i === 0 ? 0.001 : 0 })
}

function onClick(index: number) {
  emit('select', index)
}

let animUntil = 1.4

const { invalidate, now } = useOnDemandLoop(() => props.active, () => reduced.value, (dt, t) => {
  for (const tool of tools) {
    const isSel = props.selected === tool.index
    tool.sel = damp(tool.sel, isSel ? 1 : 0, 8, dt)
    const s = 1 + tool.sel * 0.14
    tool.group.scale.setScalar(s)
    tool.group.position.y = tool.sel * 0.16 + Math.sin(t * 1.5 + tool.phase) * 0.035
    tool.group.rotation.y = baseYaw[tool.index]! + tool.sel * 0.3 + Math.sin(t * 0.6 + tool.phase) * 0.16
    tool.group.rotation.z = Math.sin(t * 0.9 + tool.phase) * 0.03
  }
  return t < animUntil
})

// Opening another pocket (by keyboard or by tapping a tool) animates the tools.
watch(() => props.selected, () => {
  animUntil = now() + 1.1
  invalidate()
})
</script>

<template>
  <TresPerspectiveCamera
    :position="compact ? [0, 0.45, 5.2] : [0, 0.5, 7.9]"
    :fov="30"
    :near="0.1"
    :far="40"
    :look-at="[0, 0, 0]"
  />
  <primitive :object="kit.root" />
  <!-- invisible tap targets, one per tool -->
  <TresMesh
    v-for="(tool, i) in tools"
    :key="tool.index"
    :position="[xs[i], 0, 0.6]"
    @click="onClick(tool.index)"
  >
    <TresPlaneGeometry :args="[compact ? 0.92 : 0.95, 1.05]" />
    <TresMeshBasicMaterial :transparent="true" :opacity="0" :depth-write="false" />
  </TresMesh>
</template>
