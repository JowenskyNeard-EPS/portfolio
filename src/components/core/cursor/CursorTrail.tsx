'use client'

import { useEffect, useRef, type CSSProperties } from 'react'

import styles from './CursorTrail.module.css'

import { useFinePointer } from '@/components/core/cursor/useFinePointer'
import { useMousePosition } from '@/hooks/useMousePosition'
import { useReducedMotion } from '@/hooks/useReducedMotion'

const TRAIL_COUNT = 8
const DOT_COUNT = TRAIL_COUNT + 1
const HEAD_LERP = 0.3
const TRAIL_LERP = 0.35
const SETTLE_DISTANCE_PX = 0.05
const INTERACTIVE_SELECTOR = 'a, button, summary, [role="button"]'

interface Point {
  x: number
  y: number
}

const follow = (point: Point, target: Point, lerp: number): boolean => {
  const deltaX = target.x - point.x
  const deltaY = target.y - point.y

  point.x += deltaX * lerp
  point.y += deltaY * lerp

  return (
    Math.abs(deltaX) > SETTLE_DISTANCE_PX ||
    Math.abs(deltaY) > SETTLE_DISTANCE_PX
  )
}

export const CursorTrail = () => {
  const isFinePointer = useFinePointer()
  const { prefersReducedMotion } = useReducedMotion()
  const mouseRef = useMousePosition()
  const containerRef = useRef<HTMLDivElement>(null)
  const dotRefs = useRef<(HTMLSpanElement | null)[]>([])
  const enabled = isFinePointer && !prefersReducedMotion

  useEffect(() => {
    const container = containerRef.current

    if (!enabled || !container) {
      return undefined
    }

    const root = document.documentElement
    const points: Point[] = Array.from({ length: DOT_COUNT }, () => ({
      x: 0,
      y: 0,
    }))
    let isPlaced = false
    let frameId = 0

    const writePositions = (): void => {
      points.forEach((point, index) => {
        const dot = dotRefs.current[index]

        if (!dot) {
          return
        }

        dot.style.setProperty('--x', `${point.x}px`)
        dot.style.setProperty('--y', `${point.y}px`)
      })
    }

    const tick = (): void => {
      const mouse = mouseRef.current

      if (mouse) {
        if (!isPlaced) {
          points.forEach((point) => {
            point.x = mouse.x
            point.y = mouse.y
          })
          isPlaced = true
          container.dataset.hidden = 'false'
          root.dataset.cursorTrail = 'true'
          writePositions()
        }

        let isMoving = follow(points[0], mouse, HEAD_LERP)

        for (let index = 1; index < points.length; index += 1) {
          const isTrailMoving = follow(
            points[index],
            points[index - 1],
            TRAIL_LERP,
          )
          isMoving = isMoving || isTrailMoving
        }

        if (isMoving) {
          writePositions()
        }
      }

      frameId = window.requestAnimationFrame(tick)
    }

    const handleLeave = (): void => {
      container.dataset.hidden = 'true'
    }

    const handleEnter = (): void => {
      if (isPlaced) {
        container.dataset.hidden = 'false'
      }
    }

    const handlePointerOver = (event: PointerEvent): void => {
      const target = event.target
      const isInteractive =
        target instanceof Element &&
        target.closest(INTERACTIVE_SELECTOR) !== null

      container.dataset.interactive = isInteractive ? 'true' : 'false'
    }

    root.addEventListener('mouseleave', handleLeave)
    root.addEventListener('mouseenter', handleEnter)
    root.addEventListener('pointerover', handlePointerOver)
    frameId = window.requestAnimationFrame(tick)

    return () => {
      root.removeEventListener('mouseleave', handleLeave)
      root.removeEventListener('mouseenter', handleEnter)
      root.removeEventListener('pointerover', handlePointerOver)
      window.cancelAnimationFrame(frameId)
      delete root.dataset.cursorTrail
    }
  }, [enabled, mouseRef])

  if (!enabled) {
    return null
  }

  return (
    <div
      ref={containerRef}
      className={styles.trail}
      data-hidden="true"
      data-interactive="false"
      aria-hidden="true"
    >
      {Array.from({ length: DOT_COUNT }, (_, index) => (
        <span
          key={index}
          ref={(element) => {
            dotRefs.current[index] = element
          }}
          className={index === 0 ? styles.head : styles.dot}
          style={{ '--trail-index': index } as CSSProperties}
        />
      ))}
    </div>
  )
}
