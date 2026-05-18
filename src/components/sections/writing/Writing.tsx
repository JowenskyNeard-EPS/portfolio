'use client'

import { useCallback, useEffect, useState } from 'react'

import styles from './Writing.module.css'

import { WritingCard } from '@/components/sections/writing/WritingCard'
import { WritingFeatured } from '@/components/sections/writing/WritingFeatured'
import { Label } from '@/components/ui/Label'
import { featuredWriting, writingCards } from '@/content/writing'
import { useCursor } from '@/hooks/useCursor'
import { useSectionEnterSound } from '@/components/core/sound/useSectionEnterSound'
import { useWritingSectionReveal } from '@/components/sections/writing/useWritingSectionReveal'
import { CURSOR_STATES } from '@/lib/cursor'
import type { WritingInteraction } from '@/components/sections/writing/writingInteraction'

export const Writing = () => {
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const { setState } = useCursor()
  const { sectionRef, labelRef, gridRef, titleInnerRef, cardRefs } =
    useWritingSectionReveal()

  useSectionEnterSound(sectionRef)

  useEffect(() => {
    if (hoveredId) {
      setState(CURSOR_STATES.text)
      return
    }

    setState(CURSOR_STATES.default)
  }, [hoveredId, setState])

  useEffect(() => {
    return () => {
      setState(CURSOR_STATES.default)
    }
  }, [setState])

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
