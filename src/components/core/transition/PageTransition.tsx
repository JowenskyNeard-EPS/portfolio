'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, type ReactNode } from 'react'

import styles from './PageTransition.module.css'

import { TransitionCurtain } from '@/components/core/transition/TransitionCurtain'
import { usePageTransition } from '@/components/core/transition/usePageTransition'
import { useRouteFocus } from '@/components/core/transition/useRouteFocus'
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

  const isFirstPaint = useRef(true)

  useEffect(() => {
    isFirstPaint.current = false
  }, [])

  const pageInitial =
    isFirstPaint.current || enterWithoutMotion ? false : 'initial'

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
          initial={pageInitial}
          animate="animate"
          exit="exit"
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </>
  )
}
