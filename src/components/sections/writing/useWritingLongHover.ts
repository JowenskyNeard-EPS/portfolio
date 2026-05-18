'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

import { useIsMobile } from '@/hooks/useBreakpoint'
import { useReducedMotion } from '@/hooks/useReducedMotion'

const LONG_HOVER_MS = 4000
const LONG_PRESS_MS = 600

interface UseWritingLongHoverOptions {
  hasDraft: boolean
}

export const useWritingLongHover = ({
  hasDraft,
}: UseWritingLongHoverOptions) => {
  const [showDraft, setShowDraft] = useState(false)
  const timeoutRef = useRef<number | null>(null)
  const pressTimerRef = useRef<number | null>(null)
  const { prefersReducedMotion } = useReducedMotion()
  const isMobile = useIsMobile()

  const clearTimer = useCallback(() => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }

    if (pressTimerRef.current !== null) {
      window.clearTimeout(pressTimerRef.current)
      pressTimerRef.current = null
    }
  }, [])

  const revealDraft = useCallback(() => {
    if (hasDraft) {
      setShowDraft(true)
    }
  }, [hasDraft])

  const onPointerEnter = useCallback(() => {
    if (!hasDraft || prefersReducedMotion || isMobile) {
      return
    }

    clearTimer()
    timeoutRef.current = window.setTimeout(revealDraft, LONG_HOVER_MS)
  }, [clearTimer, hasDraft, isMobile, prefersReducedMotion, revealDraft])

  const onPointerLeave = useCallback(() => {
    clearTimer()

    if (!prefersReducedMotion && !isMobile) {
      setShowDraft(false)
    }
  }, [clearTimer, isMobile, prefersReducedMotion])

  const onPointerDown = useCallback(() => {
    if (!hasDraft || prefersReducedMotion || !isMobile) {
      return
    }

    clearTimer()
    pressTimerRef.current = window.setTimeout(revealDraft, LONG_PRESS_MS)
  }, [clearTimer, hasDraft, isMobile, prefersReducedMotion, revealDraft])

  const onPointerUp = useCallback(() => {
    if (pressTimerRef.current !== null) {
      window.clearTimeout(pressTimerRef.current)
      pressTimerRef.current = null
    }
  }, [])

  const onPointerCancel = onPointerUp

  const onFocus = useCallback(() => {
    revealDraft()
  }, [revealDraft])

  const onBlur = useCallback(() => {
    if (!prefersReducedMotion) {
      setShowDraft(false)
    }
  }, [prefersReducedMotion])

  useEffect(() => {
    return () => {
      clearTimer()
    }
  }, [clearTimer])

  return {
    showDraft: hasDraft && showDraft,
    onPointerEnter,
    onPointerLeave,
    onPointerDown,
    onPointerUp,
    onPointerCancel,
    onFocus,
    onBlur,
  }
}
