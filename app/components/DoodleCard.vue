<script setup lang="ts">
import type { Pastel } from '~/data/portfolio'

const props = withDefaults(defineProps<{
  color?: Pastel
  label?: string
  seed?: number
  hover?: boolean
}>(), {
  color: 'pink',
  seed: 1,
  hover: true,
})

const pathA = computed(() => roughRect(400, 300, props.seed, 4))
const pathB = computed(() => roughRect(400, 300, props.seed + 17, 5.5))
</script>

<template>
  <div class="doodle-card" :class="[`dc-${color}`, { 'dc-hover': hover }]">
    <svg
      class="doodle-frame"
      viewBox="0 0 400 300"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path :d="pathA" pathLength="1" />
      <path :d="pathB" pathLength="1" />
    </svg>

    <div class="relative z-10">
      <div v-if="label || $slots.header" class="dots mb-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <span v-if="label"><span aria-hidden="true">♡ ♡ ♡ </span><i>{{ label }}</i></span>
        <slot name="header" />
      </div>
      <slot />
    </div>
  </div>
</template>
