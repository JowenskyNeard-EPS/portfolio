'use client'

import { useEffect, type RefObject } from 'react'

import { useReducedMotion } from '@/hooks/useReducedMotion'

const OBSERVER_ROOT_MARGIN = '0px 0px -15% 0px'

export const useDrawOn = (
  svgRef: RefObject<HTMLElement | SVGElement | null>,
): void => {
  const { prefersReducedMotion } = useReducedMotion()

  useEffect(() => {
    const svg = svgRef.current

    if (!svg) {
      return undefined
    }

    if (prefersReducedMotion) {
      if (svg.dataset.draw === 'armed') {
        svg.dataset.draw = 'drawn'
      }
      return undefined
    }

    if (svg.dataset.draw === 'drawn') {
      return undefined
    }

    let isFirstCallback = true

    const observer = new IntersectionObserver(
      (entries) => {
        const latestEntry = entries[entries.length - 1]

        if (isFirstCallback) {
          isFirstCallback = false

          if (latestEntry.isIntersecting) {
            svg.dataset.draw = 'drawn'
            observer.disconnect()
            return
          }

          const isEntirelyBelowViewport =
            latestEntry.boundingClientRect.top >= window.innerHeight

          if (!isEntirelyBelowViewport) {
            svg.dataset.draw = 'drawn'
            observer.disconnect()
            return
          }

          svg.dataset.draw = 'armed'
          return
        }

        if (!latestEntry.isIntersecting) {
          return
        }

        svg.dataset.draw = 'drawn'
        observer.disconnect()
      },
      { rootMargin: OBSERVER_ROOT_MARGIN },
    )

    observer.observe(svg)

    return () => {
      observer.disconnect()
    }
  }, [prefersReducedMotion, svgRef])
}
