/* Shared namespace + helpers */
window.App = {
  NS: 'http://www.w3.org/2000/svg',
  rand: (n) => (Math.random() - 0.5) * n,
  clamp: (v, a, b) => Math.min(b, Math.max(a, v)),
  cssVar: (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim(),
  reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches,
};
