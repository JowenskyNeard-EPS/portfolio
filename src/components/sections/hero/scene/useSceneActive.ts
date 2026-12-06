'use client'

import { useEffect, useState, type RefObject } from 'react'

import { useReducedMotion } from '@/hooks/useReducedMotion'

export type SceneFrameloop = 'always' | 'demand' | 'never'

export const useSceneActive = (
  targetRef: RefObject<HTMLElement>,
): SceneFrameloop => {
  const { prefersReducedMotion } = useReducedMotion()
  const [isOnScreen, setIsOnScreen] = useState(true)

  useEffect(() => {
    const targetElement = targetRef.current

    if (!targetElement || prefersReducedMotion) {
      return undefined
    }

    const observer = new IntersectionObserver((entries) => {
      const latestEntry = entries[entries.length - 1]
      setIsOnScreen(latestEntry.isIntersecting)
    })

    observer.observe(targetElement)

    return () => {
      observer.disconnect()
    }
  }, [prefersReducedMotion, targetRef])

  if (prefersReducedMotion) {
    return 'demand'
  }

  return isOnScreen ? 'always' : 'never'
}
