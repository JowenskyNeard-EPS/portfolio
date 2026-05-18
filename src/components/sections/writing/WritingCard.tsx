'use client'

import { motion } from 'framer-motion'

import styles from './WritingCard.module.css'

import type { WritingEntry } from '@/content/writing'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useWritingLongHover } from '@/components/sections/writing/useWritingLongHover'
import type { WritingInteraction } from '@/components/sections/writing/writingInteraction'
import {
  excerptHeightVariants,
  reducedExcerptHeightVariants,
} from '@/components/sections/writing/writingMotion'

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
  const {
    showDraft,
    onPointerEnter: onDraftPointerEnter,
    onPointerLeave: onDraftPointerLeave,
    onPointerDown: onDraftPointerDown,
    onPointerUp: onDraftPointerUp,
    onPointerCancel: onDraftPointerCancel,
    onFocus: onDraftFocus,
    onBlur: onDraftBlur,
  } = useWritingLongHover({ hasDraft })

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
        aria-label={`${entry.title}, ${entry.tag}`}
        onPointerEnter={() => {
          interaction.onHover(entry.id)
          onDraftPointerEnter()
        }}
        onPointerLeave={() => {
          interaction.onHover(null)
          onDraftPointerLeave()
        }}
        onPointerDown={onDraftPointerDown}
        onPointerUp={onDraftPointerUp}
        onPointerCancel={onDraftPointerCancel}
        onFocus={() => {
          interaction.onHover(entry.id)
          onDraftFocus()
        }}
        onBlur={() => {
          interaction.onHover(null)
          onDraftBlur()
        }}
      >
        <h3 className={styles.title}>{entry.title}</h3>
        <time className={styles.date} dateTime={entry.dateTime}>
          {entry.date}
        </time>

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
          <p className={draftClassName} aria-hidden={!showDraft}>
            {entry.draft}
          </p>
        ) : null}
      </button>
    </div>
  )
}
