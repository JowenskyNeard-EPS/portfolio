'use client'

import { useCallback, useRef, useState } from 'react'

export type YearbookTurnDirection = 'forward' | 'backward'

export interface YearbookTurnState {
  direction: YearbookTurnDirection
  fromIndex: number
  toIndex: number
}

interface UseYearbookTurnResult {
  activeIndex: number
  announcedIndex: number
  turn: YearbookTurnState | null
  requestIndex: (nextIndex: number, shouldAnimate: boolean) => void
  completeTurn: (toIndex?: number) => void
  syncIndex: (index: number) => void
}

const clampIndex = (index: number, total: number): number => {
  if (total <= 0) {
    return 0
  }
  return Math.min(Math.max(index, 0), total - 1)
}

export const useYearbookTurn = (
  total: number,
  initialIndex: number,
  onIndexChange?: (index: number) => void,
): UseYearbookTurnResult => {
  const [activeIndex, setActiveIndex] = useState(() =>
    clampIndex(initialIndex, total),
  )
  const [announcedIndex, setAnnouncedIndex] = useState(() =>
    clampIndex(initialIndex, total),
  )
  const [turn, setTurn] = useState<YearbookTurnState | null>(null)
  const turnRef = useRef<YearbookTurnState | null>(null)
  const activeRef = useRef(activeIndex)
  activeRef.current = activeIndex

  const syncIndex = useCallback(
    (index: number) => {
      if (turnRef.current) {
        return
      }
      const clamped = clampIndex(index, total)
      if (clamped === activeRef.current) {
        return
      }
      setActiveIndex(clamped)
      setAnnouncedIndex(clamped)
    },
    [total],
  )

  const completeTurn = useCallback((toIndex?: number) => {
    const current = turnRef.current
    if (!current) {
      return
    }
    if (toIndex !== undefined && current.toIndex !== toIndex) {
      return
    }
    turnRef.current = null
    setTurn(null)
    setActiveIndex(current.toIndex)
    setAnnouncedIndex(current.toIndex)
    activeRef.current = current.toIndex
  }, [])

  const requestIndex = useCallback(
    (nextIndex: number, shouldAnimate: boolean) => {
      const fromIndex = turnRef.current?.toIndex ?? activeRef.current
      const clamped = clampIndex(nextIndex, total)
      if (clamped === fromIndex && !turnRef.current) {
        return
      }

      if (turnRef.current) {
        const snapped = turnRef.current.toIndex
        turnRef.current = null
        setTurn(null)
        setActiveIndex(snapped)
        activeRef.current = snapped
      }

      if (clamped === activeRef.current) {
        setAnnouncedIndex(clamped)
        return
      }

      setAnnouncedIndex(clamped)
      onIndexChange?.(clamped)

      if (!shouldAnimate) {
        setActiveIndex(clamped)
        activeRef.current = clamped
        return
      }

      const nextTurn: YearbookTurnState = {
        direction: clamped > fromIndex ? 'forward' : 'backward',
        fromIndex,
        toIndex: clamped,
      }
      turnRef.current = nextTurn
      setTurn(nextTurn)
    },
    [onIndexChange, total],
  )

  return {
    activeIndex,
    announcedIndex,
    turn,
    requestIndex,
    completeTurn,
    syncIndex,
  }
}
