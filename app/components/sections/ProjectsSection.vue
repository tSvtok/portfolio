<script setup lang="ts">
import { projects } from '~/data/portfolio'
</script>

<template>
  <section id="things-i-built" class="scroll-mt-24 pt-20 sm:pt-28" aria-labelledby="built-title">
    <SectionTitle note="two pop-up pages that jump off the notebook" title="Things I built" color="sky" />

    <p id="built-title" class="mb-5 max-w-2xl text-dim">
      Two projects, folded like pop-up pages. The drawings open and close; the details are right below.
    </p>

    <CanvasSlot
      label="Hand-drawn 3D pop-up pages for youCode, with a chart, and Bssahty, with a map pin and chat bubbles."
      class="aspect-[4/3] w-full sm:aspect-[5/2]"
    >
      <template #default>
        <SketchPoster label="the pop-up pages, being folded" color="mint" doodles="<>  ✧  ♡" />
      </template>
      <template #canvas="{ active, markReady, markFailed }">
        <LazyPopupBooksCanvas
          :active="active"
          class="absolute inset-0"
          @ready="markReady"
          @failed="markFailed"
        />
      </template>
    </CanvasSlot>
    <p class="hand mt-2 hidden text-center text-xl text-dim md:block">
      tap a page to fold it down or pop it up
    </p>

    <div class="mt-7 grid gap-6 md:grid-cols-2">
      <article
        v-for="(project, i) in projects"
        :key="project.id"
        data-reveal
        :data-reveal="i * 110"
      >
        <DoodleCard :color="project.color" :label="`${project.name.toLowerCase()}.page`" :seed="30 + i * 5">
          <h3 class="text-2xl font-bold" :class="TEXT[project.color]">{{ project.name }}</h3>
          <p class="hand mt-1 text-2xl leading-snug text-ink">{{ project.headline }}</p>
          <p class="mt-2">{{ project.description }}</p>

          <ul class="mt-3 flex flex-wrap gap-2" aria-label="Highlights">
            <li
              v-for="h in project.highlights"
              :key="h"
              class="rounded-full border px-3 py-0.5 text-xs"
              :class="[TEXT[project.color], `border-current`]"
            >
              {{ h }}
            </li>
          </ul>

          <p class="mt-2">
            <span v-for="s in project.stack" :key="s" class="tag">{{ s }}</span>
          </p>

          <p class="mt-5">
            <a
              :href="project.url"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 rounded-lg border-2 px-3 py-1.5 text-sm font-bold underline-offset-4 hover:underline"
              :class="[TEXT[project.color], 'border-current']"
            >
              {{ project.linkLabel }} <span class="sr-only">(opens in a new tab)</span>
              <span aria-hidden="true">↗</span>
            </a>
          </p>
        </DoodleCard>
      </article>
    </div>
  </section>
</template>
