'use client'

import { useEffect, useRef } from 'react'

import { useReducedMotion } from '@/hooks/useReducedMotion'
import { gsap } from '@/lib/gsap'

const FEATURED_SETTLE_S = 0.9
const CARD_STAGGER_S = 0.08

interface UseWritingSectionRevealResult {
  sectionRef: React.RefObject<HTMLElement>
  labelRef: React.RefObject<HTMLDivElement>
  gridRef: React.RefObject<HTMLDivElement>
  titleInnerRef: React.RefObject<HTMLHeadingElement>
  cardRefs: React.MutableRefObject<(HTMLDivElement | null)[]>
}

export const useWritingSectionReveal = (): UseWritingSectionRevealResult => {
  const sectionRef = useRef<HTMLElement>(null)
  const labelRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const titleInnerRef = useRef<HTMLHeadingElement>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])
  const { prefersReducedMotion } = useReducedMotion()

  useEffect(() => {
    const section = sectionRef.current
    const label = labelRef.current
    const grid = gridRef.current
    const titleInner = titleInnerRef.current
    const cards = cardRefs.current.filter(Boolean) as HTMLDivElement[]

    if (!section || !label || !grid || !titleInner) {
      return undefined
    }

    if (prefersReducedMotion) {
      gsap.set([label, grid, titleInner, ...cards], {
        opacity: 1,
        yPercent: 0,
      })
      return undefined
    }

    const ctx = gsap.context(() => {
      gsap.set([label, grid], { opacity: 0 })
      gsap.set(titleInner, { yPercent: 100 })
      gsap.set(cards, { opacity: 0 })

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 85%',
          once: true,
        },
      })

      timeline.to(label, { opacity: 1, duration: 0.6, ease: 'power3.out' }, 0)
      timeline.to(grid, { opacity: 1, duration: 0.6, ease: 'power3.out' }, 0)

      timeline.to(
        titleInner,
        { yPercent: 0, duration: FEATURED_SETTLE_S, ease: 'power3.out' },
        0.15,
      )

      timeline.to(
        cards,
        {
          opacity: 1,
          duration: 0.5,
          ease: 'power3.out',
          stagger: CARD_STAGGER_S,
        },
        FEATURED_SETTLE_S + 0.15,
      )
    }, section)

    return () => {
      ctx.revert()
    }
  }, [prefersReducedMotion])

  return {
    sectionRef,
    labelRef,
    gridRef,
    titleInnerRef,
    cardRefs,
  }
}
