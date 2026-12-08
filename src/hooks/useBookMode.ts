'use client'

import { useLayoutEffect, useState, type RefObject } from 'react'

/** Yearbook switches from stacked list to book layout at this width. */
export const BOOK_MODE_MIN_WIDTH = 992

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
