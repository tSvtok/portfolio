<script setup lang="ts">
import type { OrbitConfig } from './SketchSurface.vue'

const props = defineProps<{ active: boolean }>()
const emit = defineEmits<{ ready: []; failed: [] }>()

const compact = useCompact()
const orbitAllowed = useOrbitAllowed()
const reduced = useReducedMotion()
const isCompact = compact.value

const opened = ref<[boolean, boolean]>([true, true])
function toggle(i: number) {
  const next: [boolean, boolean] = [opened.value[0], opened.value[1]]
  next[i] = !next[i]
  opened.value = next
}

const orbit = computed<OrbitConfig | null>(() =>
  props.active && orbitAllowed.value && !reduced.value
    ? {
        target: [0, 0.5, 0],
        rotateSpeed: 0.45,
        minPolarAngle: Math.PI / 2 - 0.55,
        maxPolarAngle: Math.PI / 2 - 0.14,
        minAzimuthAngle: -0.55,
        maxAzimuthAngle: 0.55,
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
    <PopupBooksScene :active="active" :compact="isCompact" :opened="opened" @toggle="toggle" />
  </SketchSurface>
</template>
