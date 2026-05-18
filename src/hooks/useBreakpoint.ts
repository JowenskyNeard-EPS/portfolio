'use client'

import { useSyncExternalStore } from 'react'

import {
  getBreakpointServerSnapshot,
  getBreakpointSnapshot,
  subscribeBreakpoint,
  type Breakpoint,
} from '@/lib/breakpoint'

export const useBreakpoint = (): Breakpoint =>
  useSyncExternalStore(
    subscribeBreakpoint,
    getBreakpointSnapshot,
    getBreakpointServerSnapshot,
  )

export const useIsMobile = (): boolean => {
  const breakpoint = useBreakpoint()
  return breakpoint === 'mobile'
}
