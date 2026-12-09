'use client'

import { useEffect, useRef, type KeyboardEvent } from 'react'

import { YearbookBook } from '@/components/ui/YearbookBook'
import { YearbookControls } from '@/components/ui/YearbookControls'
import { YearbookSpreadView } from '@/components/ui/YearbookSpreadView'
import { useBookMode } from '@/hooks/useBookMode'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useYearbookTurn } from '@/hooks/useYearbookTurn'
import type { YearbookSpread } from '@/types/yearbook'

import styles from './Yearbook.module.css'

export type { YearbookSpread }

interface YearbookProps {
  label: string
  spreads: YearbookSpread[]
  initialIndex?: number
  onIndexChange?: (index: number) => void
}

export const Yearbook = ({
  label,
  spreads,
  initialIndex = 0,
  onIndexChange,
}: YearbookProps) => {
  const rootRef = useRef<HTMLElement>(null)
  const isBookMode = useBookMode(rootRef)
  const { prefersReducedMotion } = useReducedMotion()
  const total = spreads.length
  const {
    activeIndex,
    announcedIndex,
    turn,
    requestIndex,
    completeTurn,
    syncIndex,
  } = useYearbookTurn(total, initialIndex, onIndexChange)

  useEffect(() => {
    syncIndex(initialIndex)
  }, [initialIndex, syncIndex])

  const activeSpread = spreads[announcedIndex]
  const liveMessage =
    activeSpread === undefined
      ? ''
      : `Chapter ${announcedIndex + 1} of ${total}: ${activeSpread.title}`

  const goTo = (nextIndex: number) => {
    requestIndex(nextIndex, isBookMode)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      goTo(announcedIndex - 1)
      return
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      goTo(announcedIndex + 1)
    }
  }

  return (
    <section
      ref={rootRef}
      className={styles.yearbook}
      aria-label={label}
      data-mode={isBookMode ? 'book' : 'stack'}
      data-turning={turn ? 'true' : 'false'}
      data-turn-dir={turn?.direction}
      onKeyDown={isBookMode ? handleKeyDown : undefined}
    >
      {isBookMode ? (
        <YearbookControls
          liveMessage={liveMessage}
          canGoPrevious={announcedIndex > 0}
          canGoNext={announcedIndex < total - 1}
          onPreviousClick={() => goTo(announcedIndex - 1)}
          onNextClick={() => goTo(announcedIndex + 1)}
        />
      ) : null}
      {isBookMode ? (
        <YearbookBook
          spreads={spreads}
          navigation={{ activeIndex, announcedIndex, turn }}
          prefersReducedMotion={prefersReducedMotion}
          onCompleteTurn={completeTurn}
          onEdgeNavigate={(delta) => goTo(announcedIndex + delta)}
        />
      ) : (
        <div className={styles.book}>
          {spreads.map((spread, index) => (
            <YearbookSpreadView
              key={spread.id}
              spread={spread}
              index={index}
              total={total}
              isBookMode={false}
              layer="stack"
            />
          ))}
        </div>
      )}
    </section>
  )
}
