<script setup lang="ts">
import { bio, languages, site } from '~/data/portfolio'
</script>

<template>
  <section id="about" class="scroll-mt-24 pt-20 sm:pt-28" aria-labelledby="about-title">
    <SectionTitle note="first page of the sketchbook" title="Who's writing" color="mint" />

    <div class="grid items-start gap-8 md:grid-cols-[1.35fr_1fr] md:gap-12">
      <div class="space-y-6">
        <DoodleCard color="sun" label="about.md" :seed="3" data-reveal>
          <h3 id="about-title" class="sr-only">Who's writing</h3>
          <p v-for="(line, i) in bio" :key="i" class="text-base leading-relaxed sm:text-[1.05rem]">
            {{ line }}
          </p>
          <p class="mt-4 text-sm text-dim">
            <span class="text-mint">Languages:</span>{{ ' ' }}
            <template v-for="(lang, i) in languages" :key="lang.name">
              {{ lang.name }} ({{ lang.level }})<span v-if="i < languages.length - 1">, </span>
            </template>
          </p>
        </DoodleCard>

        <div class="grid gap-4 sm:grid-cols-3" data-reveal="120">
          <div class="rounded-xl border border-white/10 bg-paper px-4 py-3">
            <p class="text-xs uppercase tracking-widest text-dim">Now</p>
            <p class="mt-1 text-sm">YouCode student, Safi</p>
          </div>
          <div class="rounded-xl border border-white/10 bg-paper px-4 py-3">
            <p class="text-xs uppercase tracking-widest text-dim">Before</p>
            <p class="mt-1 text-sm">Licence in Data Science, UMP Oujda</p>
          </div>
          <div class="rounded-xl border border-white/10 bg-paper px-4 py-3">
            <p class="text-xs uppercase tracking-widest text-dim">Then</p>
            <p class="mt-1 text-sm">IT Support &amp; Systems at DingTalk, 2024–2025</p>
          </div>
        </div>
      </div>

      <figure class="mx-auto w-full max-w-[300px] md:max-w-none" data-reveal="180">
        <div class="taped" style="--tape: var(--color-pink)">
          <img
            :src="site.photo"
            :alt="site.photoAlt"
            width="600"
            height="750"
            class="block aspect-[4/5] w-full rounded-[3px] object-cover"
            loading="lazy"
            decoding="async"
          >
        </div>
        <figcaption class="hand mt-5 text-center text-2xl text-sky">
          that's me, drawn in pastel <span aria-hidden="true">✎</span>
        </figcaption>
      </figure>
    </div>
  </section>
</template>
