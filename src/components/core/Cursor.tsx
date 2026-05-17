'use client'

import { useEffect, useRef, useSyncExternalStore, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

import styles from './Cursor.module.css'

import { CursorVisual } from '@/components/core/CursorVisual'
import { useCursor } from '@/hooks/useCursor'
import { useMousePosition } from '@/hooks/useMousePosition'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import {
  COARSE_POINTER_QUERY,
  CURSOR_LAG,
  DEFAULT_CURSOR_STATE,
  HERO_TRAIL_COUNT,
} from '@/lib/cursor'

interface Point {
  x: number
  y: number
}

const subscribeToCoarsePointer = (onStoreChange: () => void): (() => void) => {
  const mediaQuery = window.matchMedia(COARSE_POINTER_QUERY)
  mediaQuery.addEventListener('change', onStoreChange)
  return () => mediaQuery.removeEventListener('change', onStoreChange)
}

const getCoarsePointerSnapshot = (): boolean =>
  window.matchMedia(COARSE_POINTER_QUERY).matches

const getCoarsePointerServerSnapshot = (): boolean => false

const lerp = (current: number, target: number, factor: number): number =>
  current + (target - current) * factor

const createTrail = (count: number): Point[] =>
  Array.from({ length: count }, () => ({ x: 0, y: 0 }))

const setTranslate = (element: HTMLElement, x: number, y: number): void => {
  element.style.transform = `translate3d(${x}px, ${y}px, 0)`
}

export const Cursor = () => {
  const { state } = useCursor()
  const { prefersReducedMotion } = useReducedMotion()
  const isCoarsePointer = useSyncExternalStore(
    subscribeToCoarsePointer,
    getCoarsePointerSnapshot,
    getCoarsePointerServerSnapshot,
  )
  const mouseRef = useMousePosition()
  const rootRef = useRef<HTMLDivElement>(null)
  const trailRefs = useRef<(HTMLSpanElement | null)[]>([])
  const positionRef = useRef<Point>({ x: 0, y: 0 })
  const trailRef = useRef<Point[]>(createTrail(HERO_TRAIL_COUNT))
  const activeState = prefersReducedMotion ? DEFAULT_CURSOR_STATE : state

  useEffect(() => {
    const root = document.documentElement

    if (isCoarsePointer) {
      root.dataset.cursorDisabled = 'true'
      return () => {
        delete root.dataset.cursorDisabled
      }
    }

    delete root.dataset.cursorDisabled
    return undefined
  }, [isCoarsePointer])

  useEffect(() => {
    if (isCoarsePointer || typeof window === 'undefined') {
      return undefined
    }

    let frameId = 0

    const tick = (): void => {
      const target = mouseRef.current ?? { x: 0, y: 0 }
      const lag = prefersReducedMotion ? 1 : CURSOR_LAG[activeState]
      const lead = positionRef.current

      lead.x = prefersReducedMotion ? target.x : lerp(lead.x, target.x, lag)
      lead.y = prefersReducedMotion ? target.y : lerp(lead.y, target.y, lag)

      const root = rootRef.current
      if (root) {
        setTranslate(root, lead.x, lead.y)
      }

      if (activeState === 'hero' && !prefersReducedMotion) {
        const trail = trailRef.current
        const heroLag = CURSOR_LAG.hero

        trail[0] = {
          x: lerp(trail[0].x, lead.x, heroLag),
          y: lerp(trail[0].y, lead.y, heroLag),
        }

        for (let index = 1; index < trail.length; index += 1) {
          const previous = trail[index - 1]
          const point = trail[index]
          point.x = lerp(point.x, previous.x, heroLag)
          point.y = lerp(point.y, previous.y, heroLag)
        }

        trailRefs.current.forEach((element, index) => {
          const point = trail[index]
          if (element && point) {
            setTranslate(element, point.x - lead.x, point.y - lead.y)
          }
        })
      }

      frameId = window.requestAnimationFrame(tick)
    }

    frameId = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(frameId)
    }
  }, [activeState, isCoarsePointer, mouseRef, prefersReducedMotion])

  if (isCoarsePointer) {
    return null
  }

  const content: ReactNode = (
    <div ref={rootRef} className={styles.root} aria-hidden="true">
      {prefersReducedMotion ? (
        <span className={`${styles.inner} ${styles.reduced}`} />
      ) : (
        <CursorVisual state={activeState} trailRefs={trailRefs} />
      )}
    </div>
  )

  if (typeof document === 'undefined') {
    return null
  }

  return createPortal(content, document.body)
}
