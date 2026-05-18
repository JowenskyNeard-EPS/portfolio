'use client'

import { AnimatePresence, motion } from 'framer-motion'

import styles from './EmploymentItem.module.css'

import { useReducedMotion } from '@/hooks/useReducedMotion'
import {
  highlightContainerVariants,
  highlightItemVariants,
  reducedHighlightContainerVariants,
  reducedHighlightItemVariants,
} from '@/components/sections/employment/employmentMotion'

interface EmploymentHighlightsProps {
  highlightsId: string
  highlights: string[]
  isExpanded: boolean
}

export const EmploymentHighlights = ({
  highlightsId,
  highlights,
  isExpanded,
}: EmploymentHighlightsProps) => {
  const { prefersReducedMotion } = useReducedMotion()

  const listVariants = prefersReducedMotion
    ? reducedHighlightContainerVariants
    : highlightContainerVariants
  const itemVariants = prefersReducedMotion
    ? reducedHighlightItemVariants
    : highlightItemVariants

  return (
    <AnimatePresence initial={false}>
      {isExpanded ? (
        <motion.ul
          id={highlightsId}
          className={styles.highlights}
          aria-live="polite"
          variants={listVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          {highlights.map((highlight) => (
            <motion.li
              key={highlight}
              className={styles.highlight}
              variants={itemVariants}
            >
              {highlight}
            </motion.li>
          ))}
        </motion.ul>
      ) : null}
    </AnimatePresence>
  )
}
