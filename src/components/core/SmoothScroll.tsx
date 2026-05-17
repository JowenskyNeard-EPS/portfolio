'use client'

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

import { useReducedMotion } from '@/hooks/useReducedMotion'
import { syncLenisWithGsap } from '@/lib/gsap'
import { createLenis, type Lenis } from '@/lib/lenis'

interface SmoothScrollContextValue {
  lenis: Lenis | null
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  lenis: null,
})

interface SmoothScrollProps {
  children: ReactNode
}

export const SmoothScroll = ({ children }: SmoothScrollProps) => {
  const { prefersReducedMotion } = useReducedMotion()
  const [lenis, setLenis] = useState<Lenis | null>(null)

  useEffect(() => {
    if (prefersReducedMotion) {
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
  }, [prefersReducedMotion])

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

export const useLenis = (): SmoothScrollContextValue => {
  return useContext(SmoothScrollContext)
}
