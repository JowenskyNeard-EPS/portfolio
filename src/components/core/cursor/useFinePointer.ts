'use client'

import { useSyncExternalStore } from 'react'

const FINE_POINTER_QUERY = '(pointer: fine)'

const subscribeToFinePointer = (onStoreChange: () => void): (() => void) => {
  const mediaQuery = window.matchMedia(FINE_POINTER_QUERY)
  mediaQuery.addEventListener('change', onStoreChange)
  return () => mediaQuery.removeEventListener('change', onStoreChange)
}

const getFinePointerSnapshot = (): boolean =>
  window.matchMedia(FINE_POINTER_QUERY).matches

const getFinePointerServerSnapshot = (): boolean => false

export const useFinePointer = (): boolean =>
  useSyncExternalStore(
    subscribeToFinePointer,
    getFinePointerSnapshot,
    getFinePointerServerSnapshot,
  )
