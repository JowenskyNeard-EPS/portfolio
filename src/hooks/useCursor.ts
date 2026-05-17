'use client'

import { createContext, useContext } from 'react'

import type { CursorState } from '@/lib/cursor'

export interface CursorContextValue {
  state: CursorState
  setState: (state: CursorState) => void
}

export const CursorContext = createContext<CursorContextValue | null>(null)

export const useCursor = (): CursorContextValue => {
  const context = useContext(CursorContext)

  if (!context) {
    throw new Error('useCursor must be used within CursorProvider')
  }

  return context
}
