<script setup lang="ts">
/**
 * The one hand-drawn line in the page gutter (xl screens).
 * It is fully drawn in the server HTML, and redrawn by scroll on the client.
 */
const d = wobblyVertical(1000, 3, 8, 14)
const progress = ref(1)

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  let raf = 0
  const update = () => {
    raf = 0
    const max = document.documentElement.scrollHeight - window.innerHeight
    progress.value = max > 0 ? clamp01(window.scrollY / max) : 1
  }
  const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
  update()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
  onBeforeUnmount(() => {
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onScroll)
    if (raf) cancelAnimationFrame(raf)
  })
})
</script>

<template>
  <div class="pointer-events-none absolute inset-y-0 left-0 hidden w-20 xl:block" aria-hidden="true">
    <svg
      class="h-full w-20 overflow-visible"
      viewBox="0 0 40 1000"
      preserveAspectRatio="none"
      :style="{ '--p': progress }"
    >
      <path class="ink-path" :d="d" pathLength="1" />
    </svg>
  </div>
</template>

<style scoped>
.ink-path {
  fill: none;
  stroke: var(--color-pink);
  stroke-width: 2.4;
  stroke-linecap: round;
  vector-effect: non-scaling-stroke;
  stroke-dasharray: 1;
  stroke-dashoffset: calc(1 - var(--p, 1));
  transition: stroke-dashoffset 0.12s linear;
}
@media (prefers-reduced-motion: reduce) {
  .ink-path { stroke-dashoffset: 0; transition: none; }
}
</style>
