'use client'

import { createContext, useContext } from 'react'

export interface ReducedMotionContextValue {
  prefersReducedMotion: boolean
}

export const ReducedMotionContext = createContext<ReducedMotionContextValue>({
  prefersReducedMotion: false,
})

export const useReducedMotion = (): ReducedMotionContextValue => {
  return useContext(ReducedMotionContext)
}
