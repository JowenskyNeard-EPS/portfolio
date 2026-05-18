'use client'

import { useEffect, useRef, useSyncExternalStore, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

import styles from './Cursor.module.css'

import { CursorIdleTrail } from '@/components/core/cursor/CursorIdleTrail'
import { CursorVisual } from '@/components/core/cursor/CursorVisual'
import { useCursor } from '@/hooks/useCursor'
import { useCursorIdle } from '@/components/core/cursor/useCursorIdle'
import { useCursorMotion } from '@/components/core/cursor/useCursorMotion'
import { useMousePosition } from '@/hooks/useMousePosition'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import {
  COARSE_POINTER_QUERY,
  DEFAULT_CURSOR_STATE,
} from '@/lib/cursor'

const subscribeToCoarsePointer = (onStoreChange: () => void): (() => void) => {
  const mediaQuery = window.matchMedia(COARSE_POINTER_QUERY)
  mediaQuery.addEventListener('change', onStoreChange)
  return () => mediaQuery.removeEventListener('change', onStoreChange)
}

const getCoarsePointerSnapshot = (): boolean =>
  window.matchMedia(COARSE_POINTER_QUERY).matches

const getCoarsePointerServerSnapshot = (): boolean => false

export const Cursor = () => {
  const { state } = useCursor()
  const { prefersReducedMotion } = useReducedMotion()
  const isCoarsePointer = useSyncExternalStore(
    subscribeToCoarsePointer,
    getCoarsePointerSnapshot,
    getCoarsePointerServerSnapshot,
  )
  const isIdle = useCursorIdle(!isCoarsePointer && !prefersReducedMotion)
  const mouseRef = useMousePosition()
  const rootRef = useRef<HTMLDivElement>(null)
  const trailRefs = useRef<(HTMLSpanElement | null)[]>([])
  const idleTrailRefs = useRef<(HTMLSpanElement | null)[]>([])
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

  useCursorMotion({
    activeState,
    isCoarsePointer,
    isIdle,
    prefersReducedMotion,
    mouseRef,
    rootRef,
    trailRefs,
    idleTrailRefs,
  })

  if (isCoarsePointer) {
    return null
  }

  const content: ReactNode = (
    <div ref={rootRef} className={styles.root} aria-hidden="true">
      {isIdle && !prefersReducedMotion ? (
        <CursorIdleTrail trailRefs={idleTrailRefs} />
      ) : null}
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
