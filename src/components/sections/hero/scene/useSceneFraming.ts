'use client'

import { useLayoutEffect, useState } from 'react'
import type { RefObject } from 'react'

import { getFramingScale } from '@/components/sections/hero/scene/framing'

const RESIZE_DEBOUNCE_MS = 150

export const useSceneFraming = (targetRef: RefObject<HTMLElement>): number => {
  const [framingScale, setFramingScale] = useState(1)

  useLayoutEffect(() => {
    const targetElement = targetRef.current

    if (!targetElement) {
      return undefined
    }

    let timeoutHandle: number | undefined

    const updateFraming = (): void => {
      const { clientWidth, clientHeight } = targetElement

      setFramingScale(getFramingScale(clientWidth / clientHeight))
    }

    const handleResize = (): void => {
      window.clearTimeout(timeoutHandle)
      timeoutHandle = window.setTimeout(updateFraming, RESIZE_DEBOUNCE_MS)
    }

    const observer = new ResizeObserver(handleResize)

    updateFraming()
    observer.observe(targetElement)

    return () => {
      observer.disconnect()
      window.clearTimeout(timeoutHandle)
    }
  }, [targetRef])

  return framingScale
}
