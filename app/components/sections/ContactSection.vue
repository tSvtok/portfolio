<script setup lang="ts">
import { site } from '~/data/portfolio'
</script>

<template>
  <section id="note" class="scroll-mt-24 pt-20 sm:pt-28" aria-labelledby="note-title">
    <SectionTitle note="tear this page out and keep it" title="Leave me a note" color="mint" />

    <div class="grid items-start gap-8 md:grid-cols-[1.1fr_1fr]">
      <div class="sticky-note max-w-xl px-6 pb-7 pt-8 sm:px-8" data-reveal>
        <h3 id="note-title" class="font-hand text-3xl leading-tight sm:text-4xl">
          Have an idea? Let's build it together.
        </h3>
        <p class="mt-2 text-sm">
          Mail me, or find me on GitHub and LinkedIn.
        </p>

        <ul class="mt-5 space-y-2 text-sm font-bold sm:text-base">
          <li>
            <a
              :href="`mailto:${site.email}`"
              class="inline-flex max-w-full items-center gap-2 break-all rounded px-1 py-1 underline decoration-2 underline-offset-4 hover:bg-black/10"
            >
              <span aria-hidden="true">$</span> mail: {{ site.email }}
            </a>
          </li>
          <li>
            <a
              :href="site.github.url"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 rounded px-1 py-1 underline decoration-2 underline-offset-4 hover:bg-black/10"
            >
              <span aria-hidden="true">$</span> github: {{ site.github.label.replace('github.com/', '') }}
              <span class="sr-only">(opens in a new tab)</span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a
              :href="site.linkedin.url"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex max-w-full items-center gap-2 break-all rounded px-1 py-1 underline decoration-2 underline-offset-4 hover:bg-black/10"
            >
              <span aria-hidden="true">$</span> linkedin: {{ site.linkedin.label.replace('linkedin.com/in/', '') }}
              <span class="sr-only">(opens in a new tab)</span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
        </ul>

        <p class="hand mt-6 text-2xl">— Khadija <span aria-hidden="true">✎</span></p>
      </div>

      <div class="pt-2 md:pt-8" data-reveal="140">
        <p class="font-hand text-3xl leading-snug text-sky">
          "A sketchbook is never finished. Neither is a web developer."
        </p>
        <p class="mt-4 text-dim">
          Thanks for following the line. If you want the short version:
          full-stack developer, YouCode student in Safi, data science graduate,
          and I like my borders wobbly.
        </p>
        <p class="mt-4 text-dim">
          <a href="#top" class="rounded underline underline-offset-4 hover:text-mint">Back to the top ↑</a>
        </p>
      </div>
    </div>
  </section>
</template>
