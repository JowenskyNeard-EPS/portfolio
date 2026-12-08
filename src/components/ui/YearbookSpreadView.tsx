'use client'

import { useId, useLayoutEffect, useRef } from 'react'

import { motion } from 'framer-motion'

import {
  leafVariants,
  reducedLeafVariants,
  reducedShadeVariants,
  shadeVariants,
} from '@/components/ui/yearbookMotion'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import type { YearbookSpread } from '@/types/yearbook'

import styles from './Yearbook.module.css'

const MAX_HIGHLIGHTS = 3

const formatPageNumber = (value: number): string =>
  String(value).padStart(2, '0')

interface YearbookSpreadViewProps {
  spread: YearbookSpread
  index: number
  total: number
  isActive: boolean
  isBookMode: boolean
}

export const YearbookSpreadView = ({
  spread,
  index,
  total,
  isActive,
  isBookMode,
}: YearbookSpreadViewProps) => {
  const titleId = useId()
  const articleRef = useRef<HTMLElement>(null)
  const { prefersReducedMotion } = useReducedMotion()
  const isInert = isBookMode && !isActive
  const motionState = !isBookMode || isActive ? 'active' : 'inactive'
  const useFlipMotion = isBookMode && !prefersReducedMotion
  const leafMotion = useFlipMotion ? leafVariants : reducedLeafVariants
  const shadeMotion = useFlipMotion ? shadeVariants : reducedShadeVariants
  const highlights = spread.highlights.slice(0, MAX_HIGHLIGHTS)
  const spreadNumber = formatPageNumber(index + 1)
  const leftPageNumber = formatPageNumber(index * 2 + 1)
  const pageCounter = `${spreadNumber} / ${formatPageNumber(total)}`

  useLayoutEffect(() => {
    const article = articleRef.current
    if (!article) {
      return
    }
    article.inert = isInert
  }, [isInert])

  return (
    <motion.article
      ref={articleRef}
      className={styles.spread}
      aria-labelledby={titleId}
      data-active={isActive ? 'true' : 'false'}
      variants={leafMotion}
      initial={false}
      animate={motionState}
    >
      <div className={styles.pageLeft}>
        <div className={styles.art} aria-hidden="true">
          {spread.art}
        </div>
        <span className={styles.pageNumber}>{leftPageNumber}</span>
      </div>
      <div className={styles.spine} aria-hidden="true" />
      <div className={styles.pageRight}>
        <p className={styles.chapter}>{spread.chapter}</p>
        <h3 id={titleId} className={styles.title}>
          {spread.title}
        </h3>
        <p className={styles.years}>{spread.years}</p>
        <p className={styles.role}>{spread.role}</p>
        <p className={styles.summary}>{spread.summary}</p>
        {highlights.length > 0 ? (
          <ul className={styles.highlights}>
            {highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        ) : null}
        {spread.superlative ? (
          <p className={styles.superlative}>{spread.superlative}</p>
        ) : null}
        <p className={styles.pageCounter}>{pageCounter}</p>
      </div>
      {isBookMode ? (
        <motion.div
          className={styles.shade}
          aria-hidden="true"
          variants={shadeMotion}
          initial={false}
          animate={motionState}
        />
      ) : null}
    </motion.article>
  )
}
