import type { Transition, Variants } from 'framer-motion'

/** Shared easing (ease-out-quint): fast start, soft landing. Mirrors `ease-smooth` in Tailwind. */
export const EASE = [0.22, 1, 0.36, 1] as const

const transition: Transition = { duration: 0.45, ease: EASE }

/**
 * The only automatic motion on the site: the page header and content fade in
 * once when a page loads. Use with `initial="hidden"` and `animate="visible"`.
 */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition },
}

/** Parent variant that reveals its `fadeUp` children one after another. */
export const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
}
