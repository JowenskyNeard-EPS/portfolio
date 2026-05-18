'use client'

import { useEffect, type RefObject } from 'react'

import { useSound } from '@/hooks/useSound'
import { ScrollTrigger } from '@/lib/gsap'

export const useSectionEnterSound = (
  sectionRef: RefObject<HTMLElement | null>,
): void => {
  const { playSound } = useSound()

  useEffect(() => {
    const section = sectionRef.current

    if (!section) {
      return undefined
    }

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        playSound('section:enter')
      },
    })

    return () => {
      trigger.kill()
    }
  }, [playSound, sectionRef])
}
