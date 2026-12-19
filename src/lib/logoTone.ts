import type { StaticImageData } from 'next/image'

/*
 * Logos sit straight on the page background, with no white plate. Those drawn
 * in black or a dark colour would vanish in dark mode, so they are inverted
 * there, with a half-turn of hue so blues stay blue and black turns white.
 * Logos that carry their own coloured tile (Michigan, Kyutai, Microsoft,
 * ENSTAFRIK, Ryz'Ôm) or bright colours are left as they are.
 */
const DARK_INK = new Set([
  'ami',
  'anthropic',
  'ensta',
  'fortinet',
  'ip-paris',
  'mila',
  'objectware',
  'openai',
  'stellantis',
  'stmicroelectronics',
  'taep',
  'xai',
])

/** Tailwind classes that keep a logo readable in dark mode. */
function stemOf(src: string | StaticImageData): string {
  const path = typeof src === 'string' ? src : src.src
  // Imported files are served as name.hash.ext, public ones as name.ext.
  return (path.split('/').pop() ?? '').split('.')[0]
}

export function logoToneClass(src: string | StaticImageData): string {
  return DARK_INK.has(stemOf(src)) ? 'dark:invert dark:hue-rotate-180' : ''
}

/*
 * Logos range from square marks to wordmarks eight times wider than tall.
 * At a fixed height the wordmarks look huge and the marks tiny, so the size
 * follows the aspect ratio instead: the wider the logo, the lower it sits (equal area),
 * which keeps every logo at a similar visual weight. The files are cropped
 * to their drawing, so the ratio is the drawing's own.
 */
/** Sparse drawings (a small mark over thin text) read smaller than their box. */
const OPTICAL_SCALE: Record<string, number> = {
  'deeplearning-ai': 1.35,
  gdp: 1.12,
}

export function logoSize(
  src: string | StaticImageData,
  { height, maxWidth }: { height: number; maxWidth: number }
): { width?: number; height: number } {
  if (typeof src === 'string' || !src.width || !src.height) return { height }
  const aspect = src.width / src.height
  const scale = OPTICAL_SCALE[stemOf(src)] ?? 1
  let h = Math.min(height * 1.12, (scale * height) / Math.sqrt(aspect))
  let w = h * aspect
  if (w > maxWidth) {
    w = maxWidth
    h = w / aspect
  }
  return { width: Math.round(w), height: Math.round(h) }
}
