<script setup lang="ts">
import { site } from "~/data/portfolio"
</script>

<template>
  <section id="top" class="relative pt-24 sm:pt-28" aria-labelledby="hero-title">
    <div class="grid items-center gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
      <div>
        <p class="text-sm text-dim">
          <span class="text-mint">khadija@sketchbook</span>:~$ whoami
        </p>
        <h1
          id="hero-title"
          class="mt-2 text-[clamp(2.5rem,7.4vw,4.7rem)] font-bold leading-[1.04] tracking-tight"
        >
          <span class="block">Khadija</span>
          <span class="block font-hand text-[1.18em] font-bold leading-[0.9] text-pink">El Haddad</span>
        </h1>
        <p class="mt-3 text-lg sm:text-xl">
          <span class="sr-only">Full Stack Web Developer</span>
          <span aria-hidden="true" class="text-sun"><TypeLine /></span>
        </p>
        <p class="hand mt-4 text-2xl leading-snug text-sky sm:text-3xl">
          ↳ scroll down, I draw while you go <span aria-hidden="true">✎</span>
        </p>

        <div class="mt-7 flex flex-wrap items-center gap-3">
          <a
            href="#things-i-built"
            class="inline-flex items-center gap-2 rounded-lg bg-mint px-4 py-2.5 font-bold text-black transition-colors hover:bg-white"
          >
            See things I built <span aria-hidden="true">↓</span>
          </a>
          <a
            :href="`mailto:${site.email}`"
            class="inline-flex items-center gap-2 rounded-lg border-2 border-pink px-4 py-2 font-bold text-pink transition-colors hover:bg-pink hover:text-black"
          >
            Say hello
          </a>
        </div>
      </div>

      <div>
        <CanvasSlot
          label="Hand-drawn 3D desk with a laptop, a notebook, a plant and a mug."
          class="aspect-[5/4] w-full"
          :delay="6000"
        >
          <template #default>
            <DeskPoster class="absolute inset-0" />
          </template>
          <template #canvas="{ active, markReady, markFailed }">
            <LazyDeskCanvas
              :active="active"
              class="absolute inset-0"
              @ready="markReady"
              @failed="markFailed"
            />
          </template>
        </CanvasSlot>
        <!-- hidden by CSS under prefers-reduced-motion, so server and client markup agree -->
        <p class="drag-hint hand mt-1 hidden text-center text-xl text-dim md:block">
          drag the desk to look around
        </p>
      </div>
    </div>
  </section>
</template>
