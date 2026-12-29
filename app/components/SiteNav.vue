<script setup lang="ts">
import { navLinks } from '~/data/portfolio'
</script>

<template>
  <header class="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-black/85 backdrop-blur">
    <nav aria-label="Main" class="mx-auto flex max-w-6xl items-center gap-3 px-4 py-2 sm:px-6 xl:pl-24">
      <a
        href="#top"
        class="shrink-0 font-hand text-2xl leading-none text-pink hover:text-mint"
        aria-label="Khadija El Haddad, back to top"
      >
        Khadija <span aria-hidden="true">✎</span>
      </a>
      <ul class="flex min-w-0 flex-1 items-center justify-end gap-0.5 overflow-x-auto text-xs sm:gap-1 sm:text-sm">
        <li v-for="link in navLinks" :key="link.href" class="shrink-0">
          <a
            :href="link.href"
            class="inline-block rounded-md px-1.5 py-2 text-dim underline-offset-4 hover:text-mint hover:underline sm:px-2"
          >
            <span class="hidden lg:inline">{{ link.label }}</span>
            <span class="lg:hidden">{{ link.short }}</span>
          </a>
        </li>
      </ul>
    </nav>
  </header>
</template>
