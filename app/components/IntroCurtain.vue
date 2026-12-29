<script setup lang="ts">
/**
 * Intro overlay: the 3D notebook opens, the name is drawn, then the curtain
 * lifts. Skippable with the button or Esc; never shown without JS, with
 * reduced motion, or twice in the same session.
 */
const show = ref(false)
const fading = ref(false)
const close = ref(false)
const skipBtn = ref<HTMLButtonElement | null>(null)
const timers: ReturnType<typeof setTimeout>[] = []
let onKey: ((e: KeyboardEvent) => void) | null = null

function finish() {
  if (close.value) return
  close.value = true
  show.value = false
  window.dispatchEvent(new CustomEvent('sketchbook:intro', { detail: { open: false } }))
  try { sessionStorage.setItem('sketchbook-intro-seen', '1') } catch { /* private mode */ }
}

function skip() {
  finish()
}

function fadeOut() {
  if (close.value) return
  fading.value = true
  timers.push(setTimeout(finish, 520))
}

onMounted(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  let seen = false
  try { seen = sessionStorage.getItem('sketchbook-intro-seen') === '1' } catch { /* private mode */ }
  if (reduce || seen) return

  show.value = true
  document.documentElement.style.overflow = 'hidden'
  window.dispatchEvent(new CustomEvent('sketchbook:intro', { detail: { open: true } }))

  onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape') skip()
  }
  window.addEventListener('keydown', onKey)

  timers.push(setTimeout(fadeOut, 4400))
  timers.push(setTimeout(finish, 5100))

  nextTick(() => skipBtn.value?.focus())
})

watch(show, (v) => {
  if (!v) document.documentElement.style.overflow = ''
})

onBeforeUnmount(() => {
  timers.forEach(clearTimeout)
  if (onKey) window.removeEventListener('keydown', onKey)
  document.documentElement.style.overflow = ''
})
</script>

<template>
  <Transition name="curtain">
    <div
      v-if="show"
      class="intro-curtain fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black px-5"
      :class="{ 'intro-fade': fading }"
      role="dialog"
      aria-modal="true"
      aria-label="Intro: the sketchbook opens and my name is drawn"
    >
      <div class="relative w-full max-w-xl">
        <!-- The notebook is drawn with CSS 3D: it paints at once, needs no
             WebGL, and the pastel line style matches the 3D scenes below. -->
        <div class="intro-book-wrap relative mx-auto aspect-[4/3] w-full max-w-[280px] sm:max-w-[330px]" aria-hidden="true">
          <div class="book3d">
            <div class="book-pages">
              <span class="page-line w-[72%] bg-mint" />
              <span class="page-line w-[82%] bg-lav" />
              <span class="page-line w-[58%] bg-sky" />
              <span class="page-line w-[70%] bg-sun" />
              <span class="page-doodle font-hand">✿</span>
              <span class="page-doodle small font-hand">♡</span>
            </div>
            <div class="book-cover">
              <span class="cover-band" />
              <span class="cover-doodle font-hand">✎</span>
            </div>
          </div>
        </div>

        <svg
          viewBox="0 0 600 170"
          class="mx-auto -mt-3 w-full max-w-lg"
          aria-hidden="true"
          focusable="false"
        >
          <text
            x="300"
            y="122"
            text-anchor="middle"
            class="font-hand name-draw"
            font-size="132"
            pathLength="1"
          >Khadija</text>
        </svg>

        <p class="hand mt-1 text-center text-2xl text-mint sm:text-3xl">
          Khadija's Living Sketchbook
        </p>
      </div>

      <button
        ref="skipBtn"
        type="button"
        class="absolute right-4 top-4 rounded-lg border-2 border-mint px-4 py-2 text-sm font-bold text-mint hover:bg-mint hover:text-black sm:right-6 sm:top-6"
        @click="skip"
      >
        Skip intro
      </button>
    </div>
  </Transition>
</template>

<style scoped>
.intro-book-wrap {
  perspective: 1000px;
  display: grid;
  place-items: center;
}

.book3d {
  position: relative;
  width: 56%;
  aspect-ratio: 3 / 4;
  transform-style: preserve-3d;
  transform: rotateX(6deg) rotateY(-14deg);
  animation: book-pop 0.5s cubic-bezier(0.2, 0.9, 0.3, 1.2) both;
}

.book-pages {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 9%;
  padding: 0 12%;
  border: 3px solid #ffe58a;
  border-radius: 8px 12px 12px 8px;
  background: #0b0b10;
  box-shadow: 0 0 0 3px #000, 8px 10px 0 rgba(0, 0, 0, 0.55);
  transform: translateX(7%) translateZ(-10px);
}

.page-line {
  display: block;
  height: 8px;
  border-radius: 99px;
}

.page-doodle {
  position: absolute;
  right: 12%;
  bottom: 10%;
  font-size: 1.7rem;
  line-height: 1;
  color: #ffe58a;
}

.page-doodle.small {
  right: 34%;
  bottom: 16%;
  font-size: 1.1rem;
  color: #ff9ecf;
  transform: rotate(-14deg);
}

.book-cover {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 3px solid #ff9ecf;
  border-radius: 8px 12px 12px 8px;
  background: linear-gradient(135deg, #1c1322, #110c17);
  backface-visibility: hidden;
  transform-origin: left center;
  animation: cover-open 1.3s cubic-bezier(0.35, 0.05, 0.25, 1) 0.35s both;
}

.book-cover::after {
  content: '';
  position: absolute;
  left: 7%;
  top: 4%;
  bottom: 4%;
  width: 3px;
  border-radius: 3px;
  background: #ff9ecf;
  opacity: 0.5;
}

.cover-band {
  position: absolute;
  left: 18%;
  right: 14%;
  top: 15%;
  height: 22%;
  border: 3px solid #9bffd8;
  border-radius: 10px;
}

.cover-doodle {
  margin-top: 18%;
  font-size: 2.6rem;
  line-height: 1;
  color: #ffe58a;
  transform: rotate(-8deg);
}

@keyframes cover-open {
  from { transform: rotateY(0deg); }
  to { transform: rotateY(-168deg); }
}

@keyframes book-pop {
  from { opacity: 0; transform: rotateX(6deg) rotateY(-14deg) scale(0.9); }
  to { opacity: 1; transform: rotateX(6deg) rotateY(-14deg) scale(1); }
}

.curtain-leave-active {
  transition: opacity 0.4s ease;
}
.curtain-leave-to {
  opacity: 0;
}
</style>
