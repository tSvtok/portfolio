<script setup lang="ts">
import type { Pastel } from '~/data/portfolio'

const props = withDefaults(defineProps<{
  label: string
  color?: Pastel
  doodles?: string
}>(), {
  color: 'mint',
  doodles: '✿  ♡  ★',
})

const stroke = computed(() => HEX[props.color])
const pathA = roughRect(400, 300, 41, 5)
</script>

<template>
  <div class="absolute inset-0 grid place-items-center overflow-hidden rounded-2xl bg-[#050508]" aria-hidden="true">
    <svg class="absolute inset-0 h-full w-full" viewBox="0 0 400 300" preserveAspectRatio="none" focusable="false">
      <path :d="pathA" fill="none" :stroke="stroke" stroke-width="2" stroke-dasharray="7 9" vector-effect="non-scaling-stroke" opacity="0.55" />
    </svg>
    <div class="relative px-6 text-center">
      <p class="text-2xl tracking-[0.3em]" :style="{ color: stroke }">{{ doodles }}</p>
      <p class="mt-2 font-hand text-2xl" :style="{ color: stroke }">{{ label }}</p>
    </div>
  </div>
</template>
