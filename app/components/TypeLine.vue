<script setup lang="ts">
/**
 * Typewriter line. The first word is server-rendered, so the page reads
 * fine without JS; cycling starts only on the client.
 */
const WORDS = ['full-stack developer', 'vue & nuxt builder', 'python api developer']

const shown = ref(WORDS[0]!)
let timer: ReturnType<typeof setTimeout> | undefined

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  let wi = 0
  let ci = WORDS[0]!.length
  let deleting = false

  const tick = () => {
    const word = WORDS[wi]!
    shown.value = word.slice(0, ci)
    if (!deleting && ci === word.length) {
      deleting = true
      timer = setTimeout(tick, 1900)
      return
    }
    if (deleting && ci === 0) {
      deleting = false
      wi = (wi + 1) % WORDS.length
    }
    ci += deleting ? -1 : 1
    timer = setTimeout(tick, deleting ? 38 : 75)
  }
  timer = setTimeout(tick, 1900)
})

onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <span class="caret">{{ shown }}</span>
</template>
