'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

import { CURSOR_IDLE_MS } from '@/components/core/easter-eggs/constants'

export const useCursorIdle = (enabled: boolean) => {
  const [isIdle, setIsIdle] = useState(false)
  const lastMoveRef = useRef(Date.now())
  const idleTimerRef = useRef<number | null>(null)

  const resetIdleTimer = useCallback(() => {
    lastMoveRef.current = Date.now()
    setIsIdle(false)

    if (idleTimerRef.current !== null) {
      window.clearTimeout(idleTimerRef.current)
    }

    idleTimerRef.current = window.setTimeout(() => {
      if (Date.now() - lastMoveRef.current >= CURSOR_IDLE_MS) {
        setIsIdle(true)
      }
    }, CURSOR_IDLE_MS)
  }, [])

  useEffect(() => {
    if (!enabled) {
      setIsIdle(false)
      return undefined
    }

    resetIdleTimer()

    const handlePointerMove = (): void => {
      resetIdleTimer()
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)

      if (idleTimerRef.current !== null) {
        window.clearTimeout(idleTimerRef.current)
      }

      setIsIdle(false)
    }
  }, [enabled, resetIdleTimer])

  return isIdle
}
