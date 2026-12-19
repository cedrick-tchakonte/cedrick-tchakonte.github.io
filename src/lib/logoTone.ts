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
export function logoToneClass(src: string | StaticImageData): string {
  const path = typeof src === 'string' ? src : src.src
  // Imported files are served as name.hash.ext, public ones as name.ext.
  const stem = (path.split('/').pop() ?? '').split('.')[0]
  return DARK_INK.has(stem) ? 'dark:invert dark:hue-rotate-180' : ''
}
