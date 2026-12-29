<script setup lang="ts">
import { projects } from '~/data/portfolio'

const GLYPHS = ['✿', '♡', '★', '✧', '~', '✎', '<>', '{ }', '☾', '✶', '/>']
const COLORS = ['#ff9ecf', '#9bffd8', '#ffe58a', '#b9a4ff', '#8fd8ff']

const mounted = ref(false)
const busy = ref(false)
const stage = ref<HTMLElement | null>(null)
const burst = ref<HTMLElement | null>(null)
const outcomes = ref<HTMLElement[]>([])

const btn = ref<HTMLButtonElement | null>(null)

onMounted(() => { mounted.value = true })

const rand = (min: number, max: number) => min + Math.random() * (max - min)
const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)]!

function setOutcome(el: Element | ComponentPublicInstance | null) {
  if (el instanceof HTMLElement && !outcomes.value.includes(el)) outcomes.value.push(el)
}

function shake() {
  if (busy.value) return
  const stageEl = stage.value
  if (!stageEl) return
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  busy.value = true

  const cards = outcomes.value
  cards.forEach(c => {
    c.classList.remove('is-settled')
    c.classList.remove('is-shaking')
    // restart the CSS animations
    void c.offsetWidth
    c.classList.add('is-shaking')
  })
  const settle = () => {
    cards.forEach(c => {
      c.classList.remove('is-shaking')
      c.classList.add('is-settled')
    })
  }

  if (reduced || typeof Element.prototype.animate !== 'function') {
    settle()
    window.setTimeout(() => {
      cards.forEach(c => c.classList.remove('is-settled'))
      busy.value = false
    }, 700)
    return
  }

  const layer = burst.value
  const stageRect = stageEl.getBoundingClientRect()
  const cx = stageRect.left + stageRect.width / 2
  const cy = stageRect.top + stageRect.height / 2
  const targets = cards.map(card => {
    const r = card.getBoundingClientRect()
    return { x: r.left + r.width / 2 - cx, y: r.top + r.height / 2 - cy, spread: r.width * 0.38 }
  })

  const count = window.innerWidth < 640 ? 14 : 28
  const maxOut = Math.min(stageRect.width * 0.42, 260)

  for (let i = 0; i < count; i++) {
    if (!layer) break
    const el = document.createElement('span')
    el.className = 'burst-doodle'
    el.textContent = pick(GLYPHS)
    el.style.color = pick(COLORS)
    el.setAttribute('aria-hidden', 'true')
    layer.appendChild(el)

    const angle = rand(0, Math.PI * 2)
    const dist = rand(0.45, 1) * maxOut
    const bx = Math.cos(angle) * dist
    const by = Math.sin(angle) * dist * 0.7 - rand(0, 40)
    const rot = rand(-120, 120)
    const target = targets[i % Math.max(1, targets.length)]
    const tx = target ? target.x + rand(-target.spread, target.spread) : bx
    const ty = target ? target.y + rand(-22, 22) : by
    const base = 'translate(-50%, -50%) '

    const anim = el.animate([
      { transform: `${base}translate(0px, 0px) scale(0.3) rotate(0deg)`, opacity: 0 },
      { transform: `${base}translate(${bx}px, ${by}px) scale(1.1) rotate(${rot}deg)`, opacity: 1, offset: 0.42 },
      { transform: `${base}translate(${bx * 1.06}px, ${by * 1.06 + 8}px) scale(1) rotate(${rot * 1.15}deg)`, opacity: 1, offset: 0.62 },
      { transform: `${base}translate(${tx}px, ${ty}px) scale(0.22) rotate(${rot * 2}deg)`, opacity: 0 },
    ], {
      duration: 1500 + rand(0, 350),
      delay: i * 14,
      easing: 'cubic-bezier(0.2, 0.7, 0.3, 1)',
      fill: 'forwards',
    })
    anim.finished.then(() => el.remove()).catch(() => el.remove())
  }

  window.setTimeout(settle, 720)
  window.setTimeout(() => {
    cards.forEach(c => c.classList.remove('is-settled'))
    busy.value = false
  }, 1750)
}
</script>

<template>
  <section id="shake" class="scroll-mt-24 pt-20 sm:pt-28" aria-labelledby="shake-title">
    <SectionTitle note="a small magic trick" title="Shake the sketchbook" color="sun" />

    <div ref="stage" class="relative">
      <div class="burst-layer" ref="burst" aria-hidden="true" />

      <DoodleCard color="sun" label="surprise.js" :seed="70" :hover="false" class="text-center" data-reveal>
        <h3 id="shake-title" class="font-hand text-3xl leading-tight text-sun sm:text-4xl">
          Shake it and see what falls out.
        </h3>
        <p class="mx-auto mt-2 max-w-xl text-sm text-dim sm:text-base">
          Every sketchbook hides a few loose doodles. Shake this one: the doodles jump out,
          then land on the two things I built.
        </p>

        <button
          v-if="mounted"
          ref="btn"
          type="button"
          class="mt-5 inline-flex items-center gap-2 rounded-xl border-2 border-black bg-sun px-5 py-2.5 font-bold text-black shadow-[4px_4px_0_#ff9ecf] transition-transform hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#ff9ecf] active:translate-y-0.5 active:shadow-[2px_2px_0_#ff9ecf] disabled:opacity-70"
          :disabled="busy"
          aria-label="Shake the sketchbook: doodles burst out and land on my two projects"
          @click="shake"
        >
          <span aria-hidden="true">✎</span> {{ busy ? 'shaking…' : 'Shake the sketchbook' }}
        </button>
        <p v-else class="hand mt-4 text-2xl text-lav">
          (this trick needs JavaScript, the two projects are below)
        </p>
      </DoodleCard>

      <div class="mt-6 grid gap-4 sm:grid-cols-2">
        <div
          v-for="p in projects"
          :key="p.id"
          :ref="setOutcome"
          class="shake-target"
          data-reveal
        >
          <DoodleCard :color="p.color" :label="`${p.name.toLowerCase()} · landed here`" :seed="80 + (p.id === 'yocode' ? 0 : 9)" :hover="false" class="h-full">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 class="text-xl font-bold" :class="TEXT[p.color]">{{ p.name }}</h3>
                <p class="text-sm text-dim">{{ p.headline }}</p>
              </div>
              <a
                :href="p.url"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1.5 rounded-lg border-2 px-3 py-1.5 text-sm font-bold underline-offset-4 hover:underline"
                :class="[TEXT[p.color], 'border-current']"
              >
                GitHub <span class="sr-only">: {{ p.name }} (opens in a new tab)</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </DoodleCard>
        </div>
      </div>
    </div>
  </section>
</template>
