import type { Variants } from 'framer-motion'

// Mirrors --duration-fast, --ease-enter and --ease-exit in src/styles/tokens.css.
// scripts/tokens/tokens.test.mjs fails if these drift from the CSS tokens.
export const DURATION_FAST_SECONDS = 0.3
export const EASE_ENTER = [0.16, 1, 0.3, 1] as const
export const EASE_EXIT = [0.7, 0, 1, 1] as const

const STAGGER_SECONDS = 0.04
const ITEM_OFFSET_PIXELS = 8

const enterTransition = { duration: DURATION_FAST_SECONDS, ease: EASE_ENTER }
const exitTransition = { duration: DURATION_FAST_SECONDS, ease: EASE_EXIT }
const instantTransition = { duration: 0 }

export const panelVariants: Variants = {
  open: {
    height: 'auto',
    opacity: 1,
    transition: { ...enterTransition, staggerChildren: STAGGER_SECONDS },
  },
  closed: { height: 0, opacity: 0, transition: exitTransition },
}

export const itemVariants: Variants = {
  open: { opacity: 1, y: 0, transition: enterTransition },
  closed: { opacity: 0, y: ITEM_OFFSET_PIXELS, transition: exitTransition },
}

export const reducedPanelVariants: Variants = {
  open: { height: 'auto', opacity: 1, transition: instantTransition },
  closed: { height: 0, opacity: 0, transition: instantTransition },
}

export const reducedItemVariants: Variants = {
  open: { opacity: 1, transition: instantTransition },
  closed: { opacity: 0, transition: instantTransition },
}
