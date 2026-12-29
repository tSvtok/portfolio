/** Ref that follows a CSS media query. Evaluated at once on the client. */
export function useMediaFlag(query: string) {
  const flag = ref(false)
  if (import.meta.client) {
    const mq = window.matchMedia(query)
    flag.value = mq.matches
    const onChange = (e: MediaQueryListEvent) => { flag.value = e.matches }
    onMounted(() => mq.addEventListener('change', onChange))
    onScopeDispose(() => mq.removeEventListener('change', onChange))
  }
  return flag
}

/** Fewer objects and no orbit controls on small screens. */
export function useCompact() {
  return useMediaFlag('(max-width: 767px)')
}

export function useReducedMotion() {
  return useMediaFlag('(prefers-reduced-motion: reduce)')
}

/**
 * Orbit controls only where a mouse can drag: a fine pointer and a wide screen.
 * Touch screens never get controls, so the canvas cannot trap page scrolling.
 */
export function useOrbitAllowed() {
  return useMediaFlag('(min-width: 768px) and (hover: hover) and (pointer: fine)')
}

/**
 * Continuous render loop for a short intro animation. Stops when the canvas
 * is off screen or the user asks for reduced motion. The scene calls
 * loop.stop() itself when its animation is finished.
 */
export function useActiveLoop(
  active: () => boolean,
  reduced: () => boolean,
  animate: (dt: number, time: number) => void,
) {
  const loop = useLoop()
  let time = 0

  loop.onBeforeRender(({ delta }) => {
    const dt = Math.min(Math.max(delta, 0), 0.05)
    time += dt
    animate(dt, time)
  })

  const sync = () => {
    if (reduced() || !active()) loop.stop()
    else loop.start()
  }

  onMounted(() => { sync() })
  watch(active, sync)
  onScopeDispose(() => { loop.stop() })

  return loop
}

/**
 * On-demand render loop: the canvas only draws a frame when `step` asks for
 * one (returns true). Idle scenes cost no GPU time. OrbitControls and prop
 * changes invalidate frames on their own.
 */
export function useOnDemandLoop(
  active: () => boolean,
  reduced: () => boolean,
  step: (dt: number, time: number) => boolean,
) {
  const { invalidate } = useTres()
  const loop = useLoop()
  let start = 0

  loop.onBeforeRender(({ delta }) => {
    if (!active() || reduced()) return
    if (!start) start = performance.now()
    const dt = Math.min(Math.max(delta, 0), 0.05)
    const time = (performance.now() - start) / 1000
    if (step(dt, time)) invalidate()
  })

  onMounted(() => { if (!reduced()) invalidate(2) })
  watch(active, (on) => { if (on && !reduced()) invalidate(2) })
  onScopeDispose(() => { loop.stop() })

  return { invalidate, loop, now: () => (start ? (performance.now() - start) / 1000 : 0) }
}
