import type { Variants } from 'framer-motion'

import {
  DURATION_FAST_SECONDS,
  EASE_ENTER,
  EASE_EXIT,
} from '@/components/ui/disclosureMotion'

const enterTransition = { duration: DURATION_FAST_SECONDS, ease: EASE_ENTER }
const exitTransition = { duration: DURATION_FAST_SECONDS, ease: EASE_EXIT }

/** 3D leaf turn around the spine. Opacity pairs with the shade overlay. */
export const leafVariants: Variants = {
  active: {
    rotateY: 0,
    opacity: 1,
    transition: enterTransition,
  },
  inactive: {
    rotateY: -72,
    opacity: 0,
    transition: exitTransition,
  },
}

export const shadeVariants: Variants = {
  active: { opacity: 0, transition: enterTransition },
  inactive: { opacity: 0.4, transition: exitTransition },
}

/** Reduced motion: opacity only, no rotateY or other transforms. */
export const reducedLeafVariants: Variants = {
  active: { opacity: 1, transition: enterTransition },
  inactive: { opacity: 0, transition: exitTransition },
}

export const reducedShadeVariants: Variants = {
  active: { opacity: 0, transition: enterTransition },
  inactive: { opacity: 0, transition: exitTransition },
}
