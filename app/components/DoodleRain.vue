<script setup lang="ts">
/**
 * Falling pastel doodles on a fixed 2D canvas behind the page.
 * Decorative, drawn at ~30 fps with a 1.5x pixel cap, paused when the tab is
 * hidden or the intro curtain is open, off for reduced motion.
 */
const GLYPHS = ['✿', '♡', '★', '✧', '~', '✎', '<>', '{ }', '0', '1', '☾', '✶', '/>']
const COLORS = ['#ff9ecf', '#9bffd8', '#ffe58a', '#b9a4ff', '#8fd8ff']

const cv = ref<HTMLCanvasElement | null>(null)
let raf = 0

onMounted(() => {
  const canvas = cv.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  type Drop = { x: number; y: number; v: number; g: string; c: string; rot: number }
  let drops: Drop[] = []
  let W = 0
  let H = 0

  const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)]!

  const size = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    W = window.innerWidth
    H = window.innerHeight
    canvas.width = Math.round(W * dpr)
    canvas.height = Math.round(H * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    const gap = W < 640 ? 84 : 56
    const count = Math.min(Math.floor(W / gap), 26)
    drops = Array.from({ length: count }, (_, i) => ({
      x: i * gap + Math.random() * gap,
      y: Math.random() * H,
      v: 0.35 + Math.random() * 0.75,
      g: GLYPHS[i % GLYPHS.length]!,
      c: COLORS[i % COLORS.length]!,
      rot: (Math.random() - 0.5) * 0.8,
    }))
  }

  let last = 0
  let lastDraw = 0
  const frame = (now: number) => {
    raf = requestAnimationFrame(frame)
    if (now - lastDraw < 30) return
    const dt = Math.min(now - last, 100) / 16.67
    last = now
    lastDraw = now
    ctx.clearRect(0, 0, W, H)
    ctx.font = '24px "Caveat Variable", cursive'
    ctx.globalAlpha = 0.42
    for (const d of drops) {
      ctx.save()
      ctx.translate(d.x + Math.sin(d.y / 46) * 8, d.y)
      ctx.rotate(d.rot + Math.sin(d.y / 70) * 0.25)
      ctx.fillStyle = d.c
      ctx.fillText(d.g, 0, 0)
      ctx.restore()
      d.y += d.v * dt
      if (d.y > H + 30) {
        d.y = -24
        d.x = Math.random() * W
        d.g = pick(GLYPHS)
        d.c = pick(COLORS)
      }
    }
    ctx.globalAlpha = 1
  }

  let running = false
  const start = () => {
    if (running) return
    running = true
    last = performance.now()
    raf = requestAnimationFrame(frame)
  }
  const stop = () => {
    running = false
    cancelAnimationFrame(raf)
  }
  // The intro curtain may mount after this canvas, so check for it as well
  // as listening for its open/close event.
  let covered = !!document.querySelector('.intro-curtain')
  const sync = () => {
    if (document.hidden || covered) stop()
    else start()
  }
  const onIntro = (e: Event) => {
    covered = !!(e as CustomEvent<{ open: boolean }>).detail?.open
    sync()
  }

  size()
  sync()
  window.addEventListener('resize', size, { passive: true })
  document.addEventListener('visibilitychange', sync)
  window.addEventListener('sketchbook:intro', onIntro)
  onBeforeUnmount(() => {
    stop()
    window.removeEventListener('resize', size)
    document.removeEventListener('visibilitychange', sync)
    window.removeEventListener('sketchbook:intro', onIntro)
  })
})
</script>

<template>
  <canvas
    ref="cv"
    class="pointer-events-none fixed inset-0 z-0 h-full w-full"
    aria-hidden="true"
  />
</template>
