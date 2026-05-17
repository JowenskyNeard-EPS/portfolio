'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

import { useReducedMotion } from '@/hooks/useReducedMotion'

const LONG_HOVER_MS = 4000

interface UseWritingLongHoverOptions {
  hasDraft: boolean
}

export const useWritingLongHover = ({
  hasDraft,
}: UseWritingLongHoverOptions) => {
  const [showDraft, setShowDraft] = useState(false)
  const timeoutRef = useRef<number | null>(null)
  const { prefersReducedMotion } = useReducedMotion()

  const clearTimer = useCallback(() => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
  }, [])

  const onPointerEnter = useCallback(() => {
    if (!hasDraft || prefersReducedMotion) {
      return
    }

    clearTimer()
    timeoutRef.current = window.setTimeout(() => {
      setShowDraft(true)
    }, LONG_HOVER_MS)
  }, [clearTimer, hasDraft, prefersReducedMotion])

  const onPointerLeave = useCallback(() => {
    clearTimer()

    if (!prefersReducedMotion) {
      setShowDraft(false)
    }
  }, [clearTimer, prefersReducedMotion])

  const onFocus = useCallback(() => {
    if (hasDraft) {
      setShowDraft(true)
    }
  }, [hasDraft])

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
    onFocus,
    onBlur,
  }
}
