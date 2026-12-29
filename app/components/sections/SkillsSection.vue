<script setup lang="ts">
import { skillGroups } from '~/data/portfolio'

const openId = ref<string>(skillGroups[0]!.id)
const openIndex = computed(() => skillGroups.findIndex(g => g.id === openId.value))
const pockets: (HTMLDetailsElement | null)[] = []

function setPocket(el: Element | ComponentPublicInstance | null, i: number) {
  pockets[i] = el instanceof HTMLDetailsElement ? el : null
}

function onToggle(i: number, event: Event) {
  const el = event.target as HTMLDetailsElement
  if (el.open) {
    openId.value = skillGroups[i]!.id
    // Accordion: close the other pockets.
    pockets.forEach((p, j) => { if (p && j !== i && p.open) p.open = false })
  } else if (openId.value === skillGroups[i]!.id) {
    openId.value = ''
  }
}

/** A click on a 3D tool opens its pocket (and scrolls it into view if needed). */
function selectFromCanvas(i: number) {
  const group = skillGroups[i]
  if (!group) return
  const el = pockets[i]
  if (el) {
    if (!el.open) el.open = true
    openId.value = group.id
    pockets.forEach((p, j) => { if (p && j !== i && p.open) p.open = false })
    const rect = el.getBoundingClientRect()
    if (rect.top < 70 || rect.bottom > window.innerHeight) {
      el.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth', block: 'center' })
    }
  }
}

function prefersReduced() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}
</script>

<template>
  <section id="pencil-case" class="scroll-mt-24 pt-20 sm:pt-28" aria-labelledby="pencil-title">
    <SectionTitle note="unzip it, pick a tool" title="Pencil case" color="pink" />

    <p id="pencil-title" class="mb-5 max-w-2xl text-dim">
      Six pockets, six groups of tools. Tap a tool in the case, or open a pocket below.
    </p>

    <CanvasSlot
      label="Hand-drawn 3D pencil case with tools: a pencil, an eraser, a paint brush, a calculator, a gear and scissors."
      class="aspect-[5/4] w-full sm:aspect-[5/2]"
    >
      <template #default>
        <SketchPoster label="the pencil case, being drawn" color="pink" doodles="✎  ✿  ♡" />
      </template>
      <template #canvas="{ active, markReady, markFailed }">
        <LazyPencilCaseCanvas
          :active="active"
          :selected="openIndex"
          class="absolute inset-0"
          @ready="markReady"
          @failed="markFailed"
          @select="selectFromCanvas"
        />
      </template>
    </CanvasSlot>
    <p class="hand mt-2 hidden text-center text-xl text-dim md:block">
      tap a tool to open its pocket
    </p>

    <ul class="mt-6 grid gap-4 md:grid-cols-2 md:gap-5">
      <li
        v-for="(group, i) in skillGroups"
        :key="group.id"
        data-reveal
        :data-reveal="(i % 2) * 90"
      >
        <details
          :ref="(el) => setPocket(el, i)"
          class="pocket"
          :class="`dc-${group.color}`"
          :open="i === 0"
          @toggle="onToggle(i, $event)"
        >
          <summary class="pocket-summary">
            <svg
              class="doodle-frame"
              viewBox="0 0 400 300"
              preserveAspectRatio="none"
              aria-hidden="true"
              focusable="false"
            >
              <path :d="roughRect(400, 300, 10 + i * 3, 4)" pathLength="1" />
              <path :d="roughRect(400, 300, 27 + i * 3, 5.5)" pathLength="1" />
            </svg>
            <span class="dots relative z-10 block">
              <span aria-hidden="true">♡ ♡ ♡ </span><i>{{ group.index }} · {{ group.object }}</i>
            </span>
            <span class="relative z-10 mt-1 flex items-center justify-between gap-3">
              <span class="text-xl font-bold" :class="TEXT[group.color]">{{ group.title }}</span>
              <span class="hand pocket-plus text-2xl" aria-hidden="true">+</span>
            </span>
          </summary>
          <div class="pocket-body">
            <p class="text-sm text-dim">{{ group.blurb }}</p>
            <p class="mt-2">
              <span v-for="item in group.items" :key="item" class="tag">{{ item }}</span>
            </p>
          </div>
        </details>
      </li>
    </ul>
  </section>
</template>
