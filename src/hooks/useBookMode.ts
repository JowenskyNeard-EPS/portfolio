'use client'

import { useLayoutEffect, useState, type RefObject } from 'react'

/** Book mode at this Yearbook width (measured: box ≤3/2+5%; floor 880). */
export const BOOK_MODE_MIN_WIDTH = 1000

export const useBookMode = (
  elementRef: RefObject<HTMLElement | null>,
): boolean => {
  const [isBookMode, setIsBookMode] = useState(false)

  useLayoutEffect(() => {
    const element = elementRef.current
    if (!element) {
      return undefined
    }

    const updateMode = () => {
      setIsBookMode(element.clientWidth >= BOOK_MODE_MIN_WIDTH)
    }

    updateMode()
    const observer = new ResizeObserver(updateMode)
    observer.observe(element)

    return () => {
      observer.disconnect()
    }
  }, [elementRef])

  return isBookMode
}
