'use client'

import { useCallback, useState } from 'react'

import styles from './Writing.module.css'

import { WritingCard } from '@/components/sections/writing/WritingCard'
import { WritingFeatured } from '@/components/sections/writing/WritingFeatured'
import { useWritingSectionReveal } from '@/components/sections/writing/useWritingSectionReveal'
import type { WritingInteraction } from '@/components/sections/writing/writingInteraction'
import { Label } from '@/components/ui/Label'
import { featuredWriting, writingCards } from '@/content/writing'

export const Writing = () => {
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const { sectionRef, labelRef, gridRef, titleInnerRef, cardRefs } =
    useWritingSectionReveal()

  const handleHover = useCallback((id: string | null) => {
    setHoveredId(id)
  }, [])

  const getInteraction = (id: string): WritingInteraction => ({
    isDimmed: hoveredId !== null && hoveredId !== id,
    onHover: handleHover,
  })

  return (
    <section
      ref={sectionRef}
      id="writing"
      className={styles.section}
      aria-label="Writing"
    >
      <div ref={labelRef} className={styles.header}>
        <Label as="h2">Writing</Label>
      </div>

      <div ref={gridRef} className={styles.grid}>
        <div className={styles.featured}>
          <WritingFeatured
            entry={featuredWriting}
            interaction={getInteraction(featuredWriting.id)}
            titleInnerRef={titleInnerRef}
          />
        </div>

        <div className={styles.cards}>
          {writingCards.map((entry, index) => (
            <div
              key={entry.id}
              ref={(element) => {
                cardRefs.current[index] = element
              }}
            >
              {index > 0 ? <div className={styles.divider} aria-hidden="true" /> : null}
              <WritingCard
                entry={entry}
                interaction={getInteraction(entry.id)}
                isHovered={hoveredId === entry.id}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
