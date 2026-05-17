'use client'

import { useSyncExternalStore } from 'react'

import { COARSE_POINTER_QUERY } from '@/lib/cursor'

const subscribeToCoarsePointer = (onStoreChange: () => void): (() => void) => {
  const mediaQuery = window.matchMedia(COARSE_POINTER_QUERY)
  mediaQuery.addEventListener('change', onStoreChange)
  return () => mediaQuery.removeEventListener('change', onStoreChange)
}

const getCoarsePointerSnapshot = (): boolean =>
  window.matchMedia(COARSE_POINTER_QUERY).matches

const getCoarsePointerServerSnapshot = (): boolean => false

export const useCoarsePointer = (): boolean =>
  useSyncExternalStore(
    subscribeToCoarsePointer,
    getCoarsePointerSnapshot,
    getCoarsePointerServerSnapshot,
  )
