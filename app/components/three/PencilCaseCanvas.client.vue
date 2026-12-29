<script setup lang="ts">
import type { OrbitConfig } from './SketchSurface.vue'

const props = defineProps<{ active: boolean; selected: number }>()
const emit = defineEmits<{ ready: []; failed: []; select: [index: number] }>()

const compact = useCompact()
const orbitAllowed = useOrbitAllowed()
const reduced = useReducedMotion()
const isCompact = compact.value

const orbit = computed<OrbitConfig | null>(() =>
  props.active && orbitAllowed.value && !reduced.value
    ? {
        target: [0, 0, 0],
        rotateSpeed: 0.45,
        minPolarAngle: Math.PI / 2 - 0.4,
        maxPolarAngle: Math.PI / 2 - 0.05,
        minAzimuthAngle: -0.5,
        maxAzimuthAngle: 0.5,
      }
    : null,
)
</script>

<template>
  <SketchSurface
    class="cursor-pointer"
    :orbit="orbit"
    :fps="30"
    @ready="emit('ready')"
    @error="emit('failed')"
  >
    <PencilCaseScene
      :active="active"
      :compact="isCompact"
      :selected="selected"
      @select="emit('select', $event)"
    />
  </SketchSurface>
</template>
