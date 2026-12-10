'use client'

import { useLayoutEffect, useState, type RefObject } from 'react'

/**
 * Book mode at this Yearbook width, so a 360px phone opens the book:
 * 360 − 2 × --margin (24px) = 312. At 280 each page still keeps a ~115px text
 * column with the narrow-page padding; below it the stacked list reads better.
 * Titles scale to two lines from here (Yearbook.module.css).
 */
export const BOOK_MODE_MIN_WIDTH = 280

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
