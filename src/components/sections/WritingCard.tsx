'use client'

import { motion } from 'framer-motion'

import styles from './WritingCard.module.css'

import type { WritingEntry } from '@/content/writing'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useWritingLongHover } from '@/hooks/useWritingLongHover'
import type { WritingInteraction } from '@/lib/writingInteraction'
import {
  excerptHeightVariants,
  reducedExcerptHeightVariants,
} from '@/lib/writingMotion'

interface WritingCardProps {
  entry: WritingEntry
  interaction: WritingInteraction
  isHovered: boolean
}

export const WritingCard = ({
  entry,
  interaction,
  isHovered,
}: WritingCardProps) => {
  const { prefersReducedMotion } = useReducedMotion()
  const hasDraft = Boolean(entry.draft)
  const { showDraft, onPointerEnter, onPointerLeave, onFocus, onBlur } =
    useWritingLongHover({ hasDraft })

  const wrapperClassName = [
    styles.wrapper,
    interaction.isDimmed ? styles.dimmed : '',
    prefersReducedMotion ? styles.reduced : '',
  ]
    .filter(Boolean)
    .join(' ')

  const draftClassName = [
    styles.draft,
    showDraft ? styles.draftVisible : '',
  ]
    .filter(Boolean)
    .join(' ')

  const excerptVariants = prefersReducedMotion
    ? reducedExcerptHeightVariants
    : excerptHeightVariants

  const excerptState = isHovered || prefersReducedMotion ? 'expanded' : 'collapsed'

  return (
    <div className={wrapperClassName}>
      <button
        type="button"
        className={styles.article}
        onMouseEnter={() => {
          interaction.onHover(entry.id)
          onPointerEnter()
        }}
        onMouseLeave={() => {
          interaction.onHover(null)
          onPointerLeave()
        }}
        onFocus={() => {
          interaction.onHover(entry.id)
          onFocus()
        }}
        onBlur={() => {
          interaction.onHover(null)
          onBlur()
        }}
      >
        <h3 className={styles.title}>{entry.title}</h3>
        <span className={styles.date}>{entry.date}</span>

        <motion.div
          className={styles.excerptWrap}
          variants={excerptVariants}
          initial={false}
          animate={excerptState}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className={styles.excerpt}>{entry.excerpt}</p>
        </motion.div>

        {hasDraft && entry.draft ? (
          <p className={draftClassName} aria-hidden="true">
            {entry.draft}
          </p>
        ) : null}
      </button>
    </div>
  )
}
