'use client'

import { useEffect, useState } from 'react'

import { useLenis } from '@/components/core/SmoothScroll'
import { useReducedMotion } from '@/hooks/useReducedMotion'

const clampProgress = (value: number): number =>
  Math.min(1, Math.max(0, value))

const getNativeScrollProgress = (): number => {
  const scrollHeight =
    document.documentElement.scrollHeight - window.innerHeight

  if (scrollHeight <= 0) {
    return 0
  }

  return clampProgress(window.scrollY / scrollHeight)
}

export const useScrollProgress = (): number => {
  const { lenis } = useLenis()
  const { prefersReducedMotion } = useReducedMotion()
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (lenis && !prefersReducedMotion) {
      const onScroll = (): void => {
        setProgress(clampProgress(lenis.progress))
      }

      onScroll()
      lenis.on('scroll', onScroll)

      return () => {
        lenis.off('scroll', onScroll)
      }
    }

    const onScroll = (): void => {
      setProgress(getNativeScrollProgress())
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
    }
  }, [lenis, prefersReducedMotion])

  return progress
}
