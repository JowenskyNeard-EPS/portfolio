'use client'

import { useEffect, useMemo, useState, type ReactNode } from 'react'

import {
  SmoothScrollContext,
  type SmoothScrollContextValue,
} from '@/hooks/useLenis'
import { useBreakpoint } from '@/hooks/useBreakpoint'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { syncLenisWithGsap } from '@/lib/gsap'
import { createLenis, type Lenis } from '@/lib/lenis'

interface SmoothScrollProps {
  children: ReactNode
}

export const SmoothScroll = ({ children }: SmoothScrollProps) => {
  const { prefersReducedMotion } = useReducedMotion()
  const breakpoint = useBreakpoint()
  const [lenis, setLenis] = useState<Lenis | null>(null)
  const useNativeScroll = prefersReducedMotion || breakpoint === 'mobile'

  useEffect(() => {
    if (useNativeScroll) {
      setLenis(null)
      return undefined
    }

    const instance = createLenis()
    setLenis(instance)
    const unsync = syncLenisWithGsap(instance)

    return () => {
      unsync()
      instance.destroy()
      setLenis(null)
    }
  }, [useNativeScroll])

  const value = useMemo<SmoothScrollContextValue>(
    () => ({ lenis }),
    [lenis],
  )

  return (
    <SmoothScrollContext.Provider value={value}>
      {children}
    </SmoothScrollContext.Provider>
  )
}
