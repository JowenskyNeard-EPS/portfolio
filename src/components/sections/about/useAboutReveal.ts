'use client'

import { useEffect, type RefObject } from 'react'

import { gsap } from '@/lib/gsap'

interface UseAboutRevealOptions {
  sectionRef: RefObject<HTMLElement | null>
  prefersReducedMotion: boolean
}

export const useAboutReveal = ({
  sectionRef,
  prefersReducedMotion,
}: UseAboutRevealOptions): void => {
  useEffect(() => {
    const section = sectionRef.current

    if (!section || prefersReducedMotion) {
      return undefined
    }

    const ctx = gsap.context(() => {
      const items = section.querySelectorAll<HTMLElement>(
        '[data-about-reveal]',
      )

      items.forEach((item) => {
        gsap.fromTo(
          item,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 85%',
              once: true,
            },
          },
        )
      })
    }, section)

    return () => {
      ctx.revert()
    }
  }, [prefersReducedMotion, sectionRef])
}
