<script setup lang="ts">
import type { OrbitConfig } from './SketchSurface.vue'

const props = defineProps<{ active: boolean }>()
const emit = defineEmits<{ ready: []; failed: [] }>()

const compact = useCompact()
const orbitAllowed = useOrbitAllowed()
const reduced = useReducedMotion()
const isCompact = compact.value

const orbit = computed<OrbitConfig | null>(() =>
  props.active && orbitAllowed.value && !reduced.value
    ? {
        target: [0, 0.5, 0],
        rotateSpeed: 0.5,
        minPolarAngle: Math.PI / 2 - 0.5,
        maxPolarAngle: Math.PI / 2 - 0.14,
        minAzimuthAngle: -0.62,
        maxAzimuthAngle: 0.62,
      }
    : null,
)
</script>

<template>
  <SketchSurface :orbit="orbit" :fps="30" @ready="emit('ready')" @error="emit('failed')">
    <DeskScene :active="active" :compact="isCompact" />
  </SketchSurface>
</template>
