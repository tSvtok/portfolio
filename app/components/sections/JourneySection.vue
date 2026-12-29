<script setup lang="ts">
import { journey } from '~/data/portfolio'

const d = wobblyVertical(1000, 11, 9, 14)
const wrap = ref<HTMLElement | null>(null)
const stops: (HTMLLIElement | null)[] = []
/** 1 = fully drawn: that is what the server HTML shows (no JS needed). */
const progress = ref(1)

function setStop(el: Element | ComponentPublicInstance | null, i: number) {
  stops[i] = el instanceof HTMLLIElement ? el : null
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  let raf = 0
  const update = () => {
    raf = 0
    const el = wrap.value
    if (!el) return
    const rect = el.getBoundingClientRect()
    const lineY = window.innerHeight * 0.62
    progress.value = rect.height > 0 ? clamp01((lineY - rect.top) / rect.height) : 1
    for (const stop of stops) {
      if (!stop) continue
      stop.classList.toggle('is-lit', stop.getBoundingClientRect().top < lineY + 30)
    }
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
  <section id="the-line-so-far" class="scroll-mt-24 pt-20 sm:pt-28" aria-labelledby="line-title">
    <SectionTitle note="one line, drawn as you scroll" title="The line so far" color="lav" />

    <p id="line-title" class="mb-8 max-w-2xl text-dim">
      School, studies and work, in the order they happened. Scroll and the pencil follows the path.
    </p>

    <div ref="wrap" class="relative">
      <svg
        class="absolute left-0 top-0 h-full w-10 overflow-visible"
        viewBox="0 0 40 1000"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
        :style="{ '--p': progress }"
      >
        <defs>
          <linearGradient id="line-gradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#8fd8ff" />
            <stop offset="25%" stop-color="#b9a4ff" />
            <stop offset="50%" stop-color="#9bffd8" />
            <stop offset="75%" stop-color="#ffe58a" />
            <stop offset="100%" stop-color="#ff9ecf" />
          </linearGradient>
        </defs>
        <path class="journey-path" :d="d" pathLength="1" />
      </svg>

      <ol class="space-y-8 pl-14 sm:space-y-10 sm:pl-16">
        <li
          v-for="(stop, i) in journey"
          :key="stop.id"
          :ref="(el) => setStop(el, i)"
          class="journey-stop relative"
          :class="`dc-${stop.color}`"
          data-reveal
        >
          <span class="journey-dot" aria-hidden="true" />
          <DoodleCard
            :color="stop.color"
            :label="`${stop.period} · ${stop.kind}`"
            :seed="50 + i * 7"
            :hover="false"
          >
            <h3 class="text-xl font-bold leading-snug" :class="TEXT[stop.color]">{{ stop.role }}</h3>
            <p class="mt-1 text-sm text-dim">
              {{ [stop.org, stop.place].filter(Boolean).join(' · ') }}
            </p>
            <p v-for="point in stop.points" :key="point" class="mt-2">{{ point }}</p>
            <p v-if="stop.stack.length" class="mt-2">
              <span v-for="s in stop.stack" :key="s" class="tag">{{ s }}</span>
            </p>
          </DoodleCard>
        </li>
      </ol>
    </div>
  </section>
</template>
