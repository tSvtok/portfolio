<script setup lang="ts">
import { OrbitControls } from '@tresjs/cientos'

export interface OrbitConfig {
  target?: [number, number, number]
  rotateSpeed?: number
  minPolarAngle?: number
  maxPolarAngle?: number
  minAzimuthAngle?: number
  maxAzimuthAngle?: number
}

const props = withDefaults(defineProps<{
  orbit?: OrbitConfig | null
  fps?: number
  dpr?: number | [number, number]
}>(), { orbit: null, fps: 30, dpr: () => [1, 2] })

const emit = defineEmits<{ ready: []; error: [error: unknown] }>()

const HALF_PI = Math.PI / 2
const o = computed(() => props.orbit)
const target = computed<[number, number, number]>(() => o.value?.target ?? [0, 0, 0])
</script>

<template>
  <!-- on-demand: frames are drawn only while a scene animates, the visitor
       drags the camera, or Three.js needs a repaint. Pixel ratio is capped at 2. -->
  <TresCanvas
    :dpr="dpr"
    clear-color="#000000"
    render-mode="on-demand"
    :antialias="true"
    :fps-limit="fps"
    style="touch-action: pan-y"
    @ready="emit('ready')"
    @error="emit('error', $event)"
  >
    <slot />
    <OrbitControls
      v-if="o"
      make-default
      :target="target"
      :enable-damping="true"
      :damping-factor="0.08"
      :enable-pan="false"
      :enable-zoom="false"
      :rotate-speed="o.rotateSpeed ?? 0.55"
      :min-polar-angle="o.minPolarAngle ?? HALF_PI - 0.55"
      :max-polar-angle="o.maxPolarAngle ?? HALF_PI - 0.1"
      :min-azimuth-angle="o.minAzimuthAngle ?? -0.65"
      :max-azimuth-angle="o.maxAzimuthAngle ?? 0.65"
    />
  </TresCanvas>
</template>
