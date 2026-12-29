<script setup lang="ts">
/**
 * Holds one 3D canvas. Shows the server-rendered poster until the canvas is
 * ready, loads the canvas only when it comes near the viewport, tells the
 * scene when it is on screen, and unmounts it (and frees WebGL) when it leaves.
 * `delay` postpones the first mount until after the page has loaded and settled,
 * or until the visitor interacts (scroll, pointer, touch, key), whichever is first.
 */
const props = withDefaults(defineProps<{
  label: string
  margin?: string
  delay?: number
}>(), {
  margin: '160px 0px',
  delay: 0,
})

const root = ref<HTMLElement | null>(null)
const inView = ref(false)
const armed = ref(props.delay <= 0)
const active = ref(false)
const ready = ref(false)
const failed = ref(false)
const webgl = ref(false)

const near = computed(() => inView.value && armed.value && !failed.value)

let ioNear: IntersectionObserver | null = null
let ioActive: IntersectionObserver | null = null
let timer: ReturnType<typeof setTimeout> | undefined
let onLoad: (() => void) | null = null
let onIntent: (() => void) | null = null
const INTENT_EVENTS = ['pointermove', 'pointerdown', 'keydown', 'touchstart', 'wheel', 'scroll'] as const

function disarm() {
  if (timer) clearTimeout(timer)
  if (onLoad) window.removeEventListener('load', onLoad)
  if (onIntent) INTENT_EVENTS.forEach(e => window.removeEventListener(e, onIntent!))
}

function markReady() {
  ready.value = true
}
function markFailed() {
  failed.value = true
  ready.value = false
}

watch(near, (v) => { if (!v) ready.value = false })

onMounted(() => {
  webgl.value = detectWebGL()
  if (!webgl.value || !root.value) return

  if (props.delay > 0) {
    const arm = () => {
      armed.value = true
      disarm()
    }
    onIntent = arm
    INTENT_EVENTS.forEach(e => window.addEventListener(e, arm, { passive: true }))
    const wait = () => { timer = setTimeout(arm, props.delay) }
    if (document.readyState === 'complete') wait()
    else {
      onLoad = wait
      window.addEventListener('load', wait, { once: true })
    }
  }

  if (!('IntersectionObserver' in window)) {
    inView.value = true
    active.value = true
    return
  }

  ioNear = new IntersectionObserver((entries) => {
    inView.value = entries.some(e => e.isIntersecting)
  }, { rootMargin: props.margin })
  ioNear.observe(root.value)

  ioActive = new IntersectionObserver((entries) => {
    active.value = entries.some(e => e.isIntersecting)
  }, { threshold: 0.02 })
  ioActive.observe(root.value)
})

onBeforeUnmount(() => {
  ioNear?.disconnect()
  ioActive?.disconnect()
  disarm()
})
</script>

<template>
  <div ref="root" class="relative" role="img" :aria-label="label">
    <slot v-if="!ready" />
    <ClientOnly v-if="webgl && near">
      <slot name="canvas" :active="active" :ready="markReady" :failed="markFailed" />
    </ClientOnly>
  </div>
</template>
