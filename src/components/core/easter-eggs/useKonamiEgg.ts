'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

import {
  KONAMI_INVERT_MS,
  KONAMI_TOAST_FADE_MS,
  KONAMI_TOAST_HOLD_MS,
} from '@/components/core/easter-eggs/constants'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useSound } from '@/hooks/useSound'

type KonamiPhase = 'hidden' | 'fade-in' | 'hold' | 'fade-out'

export const useKonamiEgg = () => {
  const [phase, setPhase] = useState<KonamiPhase>('hidden')
  const timersRef = useRef<number[]>([])
  const { prefersReducedMotion } = useReducedMotion()
  const { playSound } = useSound()

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id))
    timersRef.current = []
  }, [])

  const schedule = useCallback((callback: () => void, delay: number) => {
    const id = window.setTimeout(callback, delay)
    timersRef.current.push(id)
  }, [])

  const trigger = useCallback(() => {
    clearTimers()
    playSound('easter:found')

    const root = document.documentElement

    if (!prefersReducedMotion) {
      root.dataset.inverted = 'true'
      schedule(() => {
        delete root.dataset.inverted
      }, KONAMI_INVERT_MS)
    }

    setPhase('fade-in')

    schedule(() => {
      setPhase('hold')
    }, KONAMI_TOAST_FADE_MS)

    schedule(() => {
      setPhase('fade-out')
    }, KONAMI_TOAST_FADE_MS + KONAMI_TOAST_HOLD_MS)

    schedule(() => {
      setPhase('hidden')
    }, KONAMI_TOAST_FADE_MS * 2 + KONAMI_TOAST_HOLD_MS)
  }, [clearTimers, playSound, prefersReducedMotion, schedule])

  useEffect(() => {
    return () => {
      clearTimers()
      delete document.documentElement.dataset.inverted
    }
  }, [clearTimers])

  const toastVisible = phase !== 'hidden'

  return {
    trigger,
    toastVisible,
    toastPhase: phase,
  }
}
