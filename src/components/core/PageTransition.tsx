'use client'

import { AnimatePresence, motion } from 'framer-motion'
import type { ReactNode } from 'react'

import styles from './PageTransition.module.css'

import { TransitionCurtain } from '@/components/core/TransitionCurtain'
import { usePageTransition } from '@/hooks/usePageTransition'
import { useRouteFocus } from '@/hooks/useRouteFocus'
import {
  pageVariants,
  reducedPageVariants,
} from '@/lib/transition'

interface PageTransitionProps {
  children: ReactNode
}

export const PageTransition = ({ children }: PageTransitionProps) => {
  const {
    pathname,
    curtainPhase,
    curtainReverse,
    announcement,
    prefersReducedMotion,
    enterWithoutMotion,
  } = usePageTransition()

  useRouteFocus()

  const pageMotionVariants = prefersReducedMotion
    ? reducedPageVariants
    : pageVariants

  const showCurtain =
    !prefersReducedMotion &&
    (curtainPhase === 'cover' || curtainPhase === 'reveal')

  return (
    <>
      <div className={styles.srOnly} aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      {showCurtain ? (
        <TransitionCurtain
          phase={curtainPhase === 'cover' ? 'cover' : 'reveal'}
          reverse={curtainReverse}
        />
      ) : null}

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={pathname}
          variants={pageMotionVariants}
          initial={enterWithoutMotion ? false : 'initial'}
          animate="animate"
          exit="exit"
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </>
  )
}
