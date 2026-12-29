<script setup lang="ts">
import type { Pastel } from '~/data/portfolio'

const props = withDefaults(defineProps<{
  title: string
  note: string
  color?: Pastel
}>(), { color: 'mint' })

const noteClass = computed(() => TEXT[props.color])
</script>

<template>
  <div class="mb-9" data-reveal>
    <p class="hand text-2xl leading-tight sm:text-[1.7rem]" :class="noteClass">
      <span aria-hidden="true">✎</span> {{ note }}
    </p>
    <div class="mt-1 flex items-baseline gap-2">
      <span class="text-2xl text-dim sm:text-3xl" aria-hidden="true">//</span>
      <h2 class="text-3xl font-bold tracking-tight text-lav sm:text-4xl">
        {{ title }}
      </h2>
    </div>
  </div>
</template>
