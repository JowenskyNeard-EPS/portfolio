'use client'

import { useEffect, useRef } from 'react'

import styles from './Hero.module.css'

import { useReducedMotion } from '@/hooks/useReducedMotion'

const GRID_LINE_COUNT = 12
const GRID_LINE_KEYS = Array.from(
  { length: GRID_LINE_COUNT },
  (_, index) => `grid-line-${index}`,
)
const SPEED_UP_TIME_SCALE = 8
const SPEED_UP_EVENT_NAMES = [
  'pointerdown',
  'keydown',
  'wheel',
  'touchstart',
] as const
const SPEED_UP_LISTENER_OPTIONS: AddEventListenerOptions = {
  once: true,
  passive: true,
}

const getLineElements = (gridElement: HTMLElement): HTMLElement[] =>
  Array.from(gridElement.children).filter(
    (child): child is HTMLElement => child instanceof HTMLElement,
  )

export const HeroGrid = () => {
  const gridRef = useRef<HTMLDivElement>(null)
  const { prefersReducedMotion } = useReducedMotion()

  useEffect(() => {
    const gridElement = gridRef.current

    if (!gridElement) {
      return undefined
    }

    const lineElements = getLineElements(gridElement)

    if (prefersReducedMotion) {
      lineElements.forEach((lineElement) => {
        lineElement.style.opacity = '1'
        lineElement.style.transform = 'scaleY(1)'
      })
      return undefined
    }

    let cancelled = false
    let animationContext: { revert: () => void } | undefined
    let removeSpeedUpListeners: (() => void) | undefined

    const startDrawIn = async (): Promise<void> => {
      const { gsap } = await import('@/lib/gsap')

      if (cancelled) {
        return
      }

      animationContext = gsap.context(() => {
        const timeline = gsap.timeline()

        // expo.out approximates the --ease-enter curve, cubic-bezier(0.16, 1, 0.3, 1).
        timeline.fromTo(
          lineElements,
          { scaleY: 0, opacity: 0, transformOrigin: 'top' },
          {
            scaleY: 1,
            opacity: 1,
            duration: 0.6,
            stagger: 0.04,
            ease: 'expo.out',
          },
        )

        const handleFirstInteraction = (): void => {
          timeline.timeScale(SPEED_UP_TIME_SCALE)
        }

        SPEED_UP_EVENT_NAMES.forEach((eventName) => {
          window.addEventListener(
            eventName,
            handleFirstInteraction,
            SPEED_UP_LISTENER_OPTIONS,
          )
        })

        removeSpeedUpListeners = () => {
          SPEED_UP_EVENT_NAMES.forEach((eventName) => {
            window.removeEventListener(eventName, handleFirstInteraction)
          })
        }
      }, gridElement)
    }

    void startDrawIn()

    return () => {
      cancelled = true
      removeSpeedUpListeners?.()
      animationContext?.revert()
    }
  }, [prefersReducedMotion])

  return (
    <div ref={gridRef} className={styles.grid} aria-hidden="true">
      {GRID_LINE_KEYS.map((lineKey) => (
        <span key={lineKey} className={styles.gridLine} />
      ))}
    </div>
  )
}
