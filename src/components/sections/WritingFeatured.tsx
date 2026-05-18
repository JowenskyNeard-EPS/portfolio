'use client'

import type { RefObject } from 'react'

import styles from './WritingFeatured.module.css'

import { Label } from '@/components/ui/Label'
import type { WritingEntry } from '@/content/writing'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useWritingLongHover } from '@/hooks/useWritingLongHover'
import type { WritingInteraction } from '@/lib/writingInteraction'

interface WritingFeaturedProps {
  entry: WritingEntry
  interaction: WritingInteraction
  titleInnerRef: RefObject<HTMLHeadingElement | null>
}

export const WritingFeatured = ({
  entry,
  interaction,
  titleInnerRef,
}: WritingFeaturedProps) => {
  const { prefersReducedMotion } = useReducedMotion()
  const hasDraft = Boolean(entry.draft)
  const { showDraft, onPointerEnter, onPointerLeave, onFocus, onBlur } =
    useWritingLongHover({ hasDraft })

  const articleClassName = [
    styles.article,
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

  return (
    <button
      type="button"
      className={articleClassName}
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
      <div className={styles.titleMask}>
        <h3
          ref={titleInnerRef as RefObject<HTMLHeadingElement>}
          className={styles.title}
        >
          {entry.title}
        </h3>
      </div>

      <p className={styles.excerpt}>{entry.excerpt}</p>

      {hasDraft && entry.draft ? (
        <p className={draftClassName} aria-hidden="true">
          {entry.draft}
        </p>
      ) : null}

      <div className={styles.meta}>
        <Label>{entry.date}</Label>
        <Label>{entry.tag}</Label>
      </div>
    </button>
  )
}
