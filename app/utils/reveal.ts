/**
 * Adds the reveal-on-scroll state only after JS is running,
 * so the page is fully visible without JavaScript.
 */
export function initReveal(): void {
  if (!import.meta.client) return
  const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))
  if (!els.length) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce || !('IntersectionObserver' in window)) return

  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in')
        io.unobserve(entry.target)
      }
    }
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' })

  for (const el of els) {
    // Already on screen (or above it): show it at once, no hidden flash.
    const top = el.getBoundingClientRect().top
    if (top < window.innerHeight * 0.92) continue
    const delay = Number(el.dataset.reveal || 0)
    if (delay > 0) el.style.setProperty('--reveal-delay', `${delay}ms`)
    el.classList.add('will-reveal')
    io.observe(el)
  }
}

/** Small helper for scroll ratios. */
export function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v
}
