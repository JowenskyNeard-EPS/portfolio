'use client'

import { useEffect, useRef, type RefObject } from 'react'

export interface MousePosition {
  x: number
  y: number
}

export const useMousePosition = (): RefObject<MousePosition | null> => {
  const positionRef = useRef<MousePosition | null>(null)

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent): void => {
      positionRef.current = { x: event.clientX, y: event.clientY }
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
    }
  }, [])

  return positionRef
}
