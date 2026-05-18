'use client'

import { motion } from 'framer-motion'

import styles from './TransitionCurtain.module.css'

import {
  curtainReverseVariants,
  curtainVariants,
} from '@/lib/transition'

interface TransitionCurtainProps {
  phase: 'cover' | 'reveal'
  reverse?: boolean
}

export const TransitionCurtain = ({
  phase,
  reverse = false,
}: TransitionCurtainProps) => {
  const variants = reverse ? curtainReverseVariants : curtainVariants

  return (
    <motion.div
      className={styles.curtain}
      variants={variants}
      initial="initial"
      animate={phase === 'cover' ? 'animate' : 'exit'}
      aria-hidden="true"
    />
  )
}
