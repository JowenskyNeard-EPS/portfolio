'use client'

import { createContext, useContext } from 'react'

import type { Lenis } from '@/lib/lenis'

export interface SmoothScrollContextValue {
  lenis: Lenis | null
}

export const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  lenis: null,
})

export const useLenis = (): SmoothScrollContextValue => {
  return useContext(SmoothScrollContext)
}
