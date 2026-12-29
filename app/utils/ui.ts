import type { Pastel } from '~/data/portfolio'

/** Full Tailwind class names, so the scanner keeps them. */
export const TEXT: Record<Pastel, string> = {
  pink: 'text-pink',
  mint: 'text-mint',
  sun: 'text-sun',
  lav: 'text-lav',
  sky: 'text-sky',
}

export const BG: Record<Pastel, string> = {
  pink: 'bg-pink',
  mint: 'bg-mint',
  sun: 'bg-sun',
  lav: 'bg-lav',
  sky: 'bg-sky',
}

export const HEX: Record<Pastel, string> = {
  pink: '#ff9ecf',
  mint: '#9bffd8',
  sun: '#ffe58a',
  lav: '#b9a4ff',
  sky: '#8fd8ff',
}
