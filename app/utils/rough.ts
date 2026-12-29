/**
 * Deterministic hand-drawn SVG path builders.
 * They run during SSR too, so the HTML and the client always agree.
 */

export function mulberry(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

type Pt = [number, number]

function sidePoints(a: Pt, b: Pt, rand: () => number, amp: number, steps = 4): Pt[] {
  const dx = b[0] - a[0]
  const dy = b[1] - a[1]
  const len = Math.hypot(dx, dy) || 1
  const nx = -dy / len
  const ny = dx / len
  const pts: Pt[] = []
  for (let i = 1; i < steps; i++) {
    const t = i / steps
    const off = (rand() - 0.5) * 2 * amp
    pts.push([Number((a[0] + dx * t + nx * off).toFixed(1)), Number((a[1] + dy * t + ny * off).toFixed(1))])
  }
  return pts
}

/** A wobbly rounded rectangle, sized in a 400 x 300 viewBox. */
export function roughRect(w = 400, h = 300, seed = 1, amp = 4, inset = 6, r = 14): string {
  const rand = mulberry(seed * 7919 + 13)
  const x0 = inset
  const y0 = inset
  const x1 = w - inset
  const y1 = h - inset
  const jx = () => (rand() - 0.5) * 2
  const jy = () => (rand() - 0.5) * 2

  let d = `M${(x0 + r + jx()).toFixed(1)} ${(y0 + jy()).toFixed(1)}`

  const addSide = (a: Pt, b: Pt) => {
    for (const p of sidePoints(a, b, rand, amp)) d += ` L${p[0]} ${p[1]}`
  }
  const corner = (cx: number, cy: number, ex: number, ey: number) => {
    d += ` Q${cx + jx() * 1.5} ${cy + jy() * 1.5} ${ex + jx()} ${ey + jy()}`
  }

  // top edge -> top-right corner
  addSide([x0 + r, y0], [x1 - r, y0])
  corner(x1, y0, x1, y0 + r)
  // right edge -> bottom-right corner
  addSide([x1, y0 + r], [x1, y1 - r])
  corner(x1, y1, x1 - r, y1)
  // bottom edge -> bottom-left corner
  addSide([x1 - r, y1], [x0 + r, y1])
  corner(x0, y1, x0, y1 - r)
  // left edge -> top-left corner
  addSide([x0, y1 - r], [x0, y0 + r])
  corner(x0, y0, x0 + r, y0)

  return d + ' Z'
}

/** A wobbly vertical line, 0..height tall, around x = 20. */
export function wobblyVertical(height = 1000, seed = 3, amp = 7, steps = 8): string {
  const rand = mulberry(seed * 104729 + 7)
  let d = `M${(20 + (rand() - 0.5) * amp).toFixed(1)} 0`
  for (let i = 1; i <= steps; i++) {
    const y = (height * i) / steps
    const x = 20 + (rand() - 0.5) * 2 * amp
    const cx = 20 + (rand() - 0.5) * 2 * amp * 1.6
    const cy = y - height / steps / 2
    d += ` Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`
  }
  return d
}

/** A horizontal wobbly line from x0 to x1 at y. */
export function wobblyHorizontal(width = 800, seed = 5, amp = 4, steps = 7, y = 10): string {
  const rand = mulberry(seed * 15485863 + 3)
  let d = `M0 ${(y + (rand() - 0.5) * amp).toFixed(1)}`
  for (let i = 1; i <= steps; i++) {
    const x = (width * i) / steps
    const ny = y + (rand() - 0.5) * 2 * amp
    const cx = x - width / steps / 2
    const cy = y + (rand() - 0.5) * 3 * amp
    d += ` Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x.toFixed(1)} ${ny.toFixed(1)}`
  }
  return d
}
