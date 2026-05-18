'use client'

import { useCallback, type KeyboardEvent, type RefObject } from 'react'

import { useIsMobile } from '@/hooks/useBreakpoint'
import { useReducedMotion } from '@/hooks/useReducedMotion'

interface UseWorkSectionKeysOptions {
  sectionRef: RefObject<HTMLElement | null>
}

export const useWorkSectionKeys = ({
  sectionRef,
}: UseWorkSectionKeysOptions) => {
  const isMobile = useIsMobile()
  const { prefersReducedMotion } = useReducedMotion()

  return useCallback(
    (event: KeyboardEvent<HTMLElement>) => {
      if (isMobile || prefersReducedMotion) {
        return
      }

      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') {
        return
      }

      const section = sectionRef.current

      if (!section) {
        return
      }

      const slides = Array.from(
        section.querySelectorAll<HTMLButtonElement>('[data-project-id]'),
      )

      if (slides.length === 0) {
        return
      }

      const activeIndex = slides.findIndex(
        (slide) => slide === document.activeElement,
      )
      const delta = event.key === 'ArrowRight' ? 1 : -1
      const nextIndex =
        activeIndex === -1
          ? 0
          : (activeIndex + delta + slides.length) % slides.length

      event.preventDefault()
      slides[nextIndex]?.focus()
    },
    [isMobile, prefersReducedMotion, sectionRef],
  )
}
