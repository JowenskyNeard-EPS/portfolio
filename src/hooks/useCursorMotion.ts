'use client'

import { useEffect, useRef } from 'react'

import {
  CURSOR_LAG,
  HERO_TRAIL_COUNT,
  IDLE_TRAIL_COUNT,
  IDLE_TRAIL_LAG,
  type CursorState,
} from '@/lib/cursor'

interface Point {
  x: number
  y: number
}

interface UseCursorMotionOptions {
  activeState: CursorState
  isCoarsePointer: boolean
  isIdle: boolean
  prefersReducedMotion: boolean
  mouseRef: React.RefObject<{ x: number; y: number } | null>
  rootRef: React.RefObject<HTMLDivElement | null>
  trailRefs: React.MutableRefObject<(HTMLSpanElement | null)[]>
  idleTrailRefs: React.MutableRefObject<(HTMLSpanElement | null)[]>
}

const lerp = (current: number, target: number, factor: number): number =>
  current + (target - current) * factor

const createTrail = (count: number): Point[] =>
  Array.from({ length: count }, () => ({ x: 0, y: 0 }))

const setTranslate = (element: HTMLElement, x: number, y: number): void => {
  element.style.transform = `translate3d(${x}px, ${y}px, 0)`
}

export const useCursorMotion = ({
  activeState,
  isCoarsePointer,
  isIdle,
  prefersReducedMotion,
  mouseRef,
  rootRef,
  trailRefs,
  idleTrailRefs,
}: UseCursorMotionOptions) => {
  const positionRef = useRef<Point>({ x: 0, y: 0 })
  const trailRef = useRef<Point[]>(createTrail(HERO_TRAIL_COUNT))
  const idleTrailRef = useRef<Point[]>(createTrail(IDLE_TRAIL_COUNT))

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

      if (isIdle && !prefersReducedMotion) {
        const idleTrail = idleTrailRef.current

        idleTrail[0] = {
          x: lerp(idleTrail[0].x, lead.x, IDLE_TRAIL_LAG),
          y: lerp(idleTrail[0].y, lead.y, IDLE_TRAIL_LAG),
        }

        for (let index = 1; index < idleTrail.length; index += 1) {
          const previous = idleTrail[index - 1]
          const point = idleTrail[index]
          point.x = lerp(point.x, previous.x, IDLE_TRAIL_LAG)
          point.y = lerp(point.y, previous.y, IDLE_TRAIL_LAG)
        }

        idleTrailRefs.current.forEach((element, index) => {
          const point = idleTrail[index]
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
  }, [
    activeState,
    idleTrailRefs,
    isCoarsePointer,
    isIdle,
    mouseRef,
    prefersReducedMotion,
    rootRef,
    trailRefs,
  ])
}
