import type { Transition, Variants } from 'framer-motion'

import { EASE_ENTER, EASE_EXIT } from '@/components/ui/disclosureMotion'

export const YEARBOOK_TURN_SECONDS = 0.95

export const turnTransition: Transition = {
  duration: YEARBOOK_TURN_SECONDS,
  ease: EASE_ENTER,
}

export const reducedOutVariants: Variants = {
  visible: { opacity: 1, transition: { duration: 0 } },
  hidden: {
    opacity: 0,
    transition: { duration: 0.3, ease: EASE_EXIT },
  },
}

export const reducedInVariants: Variants = {
  hidden: { opacity: 0, transition: { duration: 0 } },
  visible: {
    opacity: 1,
    transition: { duration: 0.3, ease: EASE_ENTER, delay: 0.3 },
  },
}
