'use client'

import { useEffect, useSyncExternalStore, type ReactNode } from 'react'

import {
  ReducedMotionContext,
  type ReducedMotionContextValue,
} from '@/hooks/useReducedMotion'
import { gsap } from '@/lib/gsap'

const MEDIA_QUERY = '(prefers-reduced-motion: reduce)'

const subscribeToReducedMotion = (onStoreChange: () => void): (() => void) => {
  const mediaQuery = window.matchMedia(MEDIA_QUERY)
  mediaQuery.addEventListener('change', onStoreChange)
  return () => mediaQuery.removeEventListener('change', onStoreChange)
}

const getReducedMotionSnapshot = (): boolean =>
  window.matchMedia(MEDIA_QUERY).matches

const getReducedMotionServerSnapshot = (): boolean => false

interface ReducedMotionProviderProps {
  children: ReactNode
}

export const ReducedMotionProvider = ({
  children,
}: ReducedMotionProviderProps) => {
  const prefersReducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  )

  useEffect(() => {
    gsap.globalTimeline.timeScale(prefersReducedMotion ? 100 : 1)

    return () => {
      gsap.globalTimeline.timeScale(1)
    }
  }, [prefersReducedMotion])

  const value: ReducedMotionContextValue = { prefersReducedMotion }

  return (
    <ReducedMotionContext.Provider value={value}>
      {children}
    </ReducedMotionContext.Provider>
  )
}
