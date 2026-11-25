'use client'

import { useEffect, useState } from 'react'

const clampProgress = (value: number): number =>
  Math.min(1, Math.max(0, value))

const getScrollProgress = (): number => {
  const scrollHeight =
    document.documentElement.scrollHeight - window.innerHeight

  if (scrollHeight <= 0) {
    return 0
  }

  return clampProgress(window.scrollY / scrollHeight)
}

export const useScrollProgress = (): number => {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = (): void => {
      setProgress(getScrollProgress())
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return progress
}
