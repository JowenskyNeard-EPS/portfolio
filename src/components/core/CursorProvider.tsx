'use client'

import {
  useCallback,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

import { CursorContext, type CursorContextValue } from '@/hooks/useCursor'
import { DEFAULT_CURSOR_STATE, type CursorState } from '@/lib/cursor'

interface CursorProviderProps {
  children: ReactNode
}

export const CursorProvider = ({ children }: CursorProviderProps) => {
  const [state, setState] = useState<CursorState>(DEFAULT_CURSOR_STATE)

  const setCursorState = useCallback((nextState: CursorState) => {
    setState(nextState)
  }, [])

  const value = useMemo<CursorContextValue>(
    () => ({
      state,
      setState: setCursorState,
    }),
    [state, setCursorState],
  )

  return (
    <CursorContext.Provider value={value}>{children}</CursorContext.Provider>
  )
}
