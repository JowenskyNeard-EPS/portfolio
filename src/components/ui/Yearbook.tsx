'use client'

import { useEffect, useRef, useState, type KeyboardEvent } from 'react'

import { YearbookSpreadView } from '@/components/ui/YearbookSpreadView'
import { useBookMode } from '@/hooks/useBookMode'
import type { YearbookSpread } from '@/types/yearbook'

import styles from './Yearbook.module.css'

export type { YearbookSpread }

interface YearbookProps {
  label: string
  spreads: YearbookSpread[]
  initialIndex?: number
  onIndexChange?: (index: number) => void
}

const clampIndex = (index: number, total: number): number => {
  if (total <= 0) {
    return 0
  }
  return Math.min(Math.max(index, 0), total - 1)
}

export const Yearbook = ({
  label,
  spreads,
  initialIndex = 0,
  onIndexChange,
}: YearbookProps) => {
  const rootRef = useRef<HTMLElement>(null)
  const isBookMode = useBookMode(rootRef)
  const [activeIndex, setActiveIndex] = useState(() =>
    clampIndex(initialIndex, spreads.length),
  )
  const total = spreads.length
  const activeSpread = spreads[activeIndex]
  const liveMessage =
    activeSpread === undefined
      ? ''
      : `Chapter ${activeIndex + 1} of ${total}: ${activeSpread.title}`

  useEffect(() => {
    setActiveIndex(clampIndex(initialIndex, spreads.length))
  }, [initialIndex, spreads.length])

  const goToIndex = (nextIndex: number) => {
    const clamped = clampIndex(nextIndex, total)
    if (clamped === activeIndex) {
      return
    }
    setActiveIndex(clamped)
    onIndexChange?.(clamped)
  }

  const handlePreviousClick = () => {
    goToIndex(activeIndex - 1)
  }

  const handleNextClick = () => {
    goToIndex(activeIndex + 1)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      goToIndex(activeIndex - 1)
      return
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      goToIndex(activeIndex + 1)
    }
  }

  return (
    <section
      ref={rootRef}
      className={styles.yearbook}
      aria-label={label}
      data-mode={isBookMode ? 'book' : 'stack'}
      onKeyDown={isBookMode ? handleKeyDown : undefined}
    >
      {isBookMode ? (
        <>
          <div className={styles.controls}>
            <button
              type="button"
              className={styles.control}
              onClick={handlePreviousClick}
              disabled={activeIndex <= 0}
            >
              Previous
            </button>
            <button
              type="button"
              className={styles.control}
              onClick={handleNextClick}
              disabled={activeIndex >= total - 1}
            >
              Next
            </button>
          </div>
          <div className={styles.liveRegion} aria-live="polite">
            {liveMessage}
          </div>
        </>
      ) : null}
      <div className={styles.book}>
        {spreads.map((spread, index) => (
          <YearbookSpreadView
            key={spread.id}
            spread={spread}
            index={index}
            total={total}
            isActive={index === activeIndex}
            isBookMode={isBookMode}
          />
        ))}
        {isBookMode ? (
          <>
            <div
              className={styles.edgePrevious}
              aria-hidden="true"
              onClick={
                activeIndex <= 0 ? undefined : handlePreviousClick
              }
            />
            <div
              className={styles.edgeNext}
              aria-hidden="true"
              onClick={
                activeIndex >= total - 1 ? undefined : handleNextClick
              }
            />
          </>
        ) : null}
      </div>
    </section>
  )
}
