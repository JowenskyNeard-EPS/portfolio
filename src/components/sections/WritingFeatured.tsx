'use client'

import type { RefObject } from 'react'

import styles from './WritingFeatured.module.css'

import { Label } from '@/components/ui/Label'
import type { WritingEntry } from '@/content/writing'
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
  const articleClassName = [
    styles.article,
    interaction.isDimmed ? styles.dimmed : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <article
      className={articleClassName}
      onMouseEnter={() => interaction.onHover(entry.id)}
      onMouseLeave={() => interaction.onHover(null)}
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

      <div className={styles.meta}>
        <Label>{entry.date}</Label>
        <Label>{entry.tag}</Label>
      </div>
    </article>
  )
}
