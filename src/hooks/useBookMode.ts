'use client'

import { useLayoutEffect, useState, type RefObject } from 'react'

/**
 * Book mode at this Yearbook width, so a 768px viewport opens the book:
 * 768 − 2 × --margin (6vw = 46.08) = 675.84; a 15px classic scrollbar leaves
 * ~661; rounded down to 640. Titles scale to two lines from here (Yearbook.module.css).
 */
export const BOOK_MODE_MIN_WIDTH = 640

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
