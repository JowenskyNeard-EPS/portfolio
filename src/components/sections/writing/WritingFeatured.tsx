'use client'

import type { RefObject } from 'react'

import styles from './WritingFeatured.module.css'

import { Label } from '@/components/ui/Label'
import type { WritingEntry } from '@/content/writing'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useWritingLongHover } from '@/components/sections/writing/useWritingLongHover'
import type { WritingInteraction } from '@/components/sections/writing/writingInteraction'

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
        <p className={draftClassName} aria-hidden={!showDraft}>
          {entry.draft}
        </p>
      ) : null}

      <div className={styles.meta}>
        <Label>
          <time dateTime={entry.dateTime}>{entry.date}</time>
        </Label>
        <Label>{entry.tag}</Label>
      </div>
    </button>
  )
}
