'use client'

import { useEffect, type RefObject } from 'react'

import { gsap, ScrollTrigger } from '@/lib/gsap'

const ABOUT_PARALLAX_MAX = 60
const PIN_SCROLL_END = '+=180%'
const COLOR_WARM = '#0f0e0b'
const COLOR_VOID = '#050505'

interface UseAboutScrollOptions {
  sectionRef: RefObject<HTMLElement | null>
  visualRef: RefObject<HTMLButtonElement | null>
  isMobile: boolean
  prefersReducedMotion: boolean
}

export const useAboutScroll = ({
  sectionRef,
  visualRef,
  isMobile,
  prefersReducedMotion,
}: UseAboutScrollOptions): void => {
  useEffect(() => {
    const section = sectionRef.current

    if (!section || prefersReducedMotion) {
      return undefined
    }

    const ctx = gsap.context(() => {
      const warmBackground = gsap.to(section, {
        backgroundColor: COLOR_WARM,
        duration: 1.2,
        ease: 'power2.inOut',
        paused: true,
      })

      const coolBackground = gsap.to(section, {
        backgroundColor: COLOR_VOID,
        duration: 0.8,
        ease: 'power2.inOut',
        paused: true,
      })

      ScrollTrigger.create({
        trigger: section,
        start: 'top bottom',
        onEnter: () => {
          window.dispatchEvent(new CustomEvent('hero:fadeout'))
          warmBackground.restart()
        },
        onLeaveBack: () => {
          coolBackground.restart()
        },
        onLeave: () => {
          coolBackground.restart()
        },
      })

      const fragments = section.querySelectorAll<HTMLElement>('[data-fragment-inner]')

      if (isMobile) {
        fragments.forEach((fragment) => {
          gsap.fromTo(
            fragment,
            { yPercent: 100, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.9,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: fragment,
                start: 'top 85%',
                once: true,
              },
            },
          )
        })
      } else {
        gsap.set(fragments, { yPercent: 105 })

        const fragmentCount = fragments.length
        const segment = 1 / fragmentCount
        const enterDuration = segment * 0.55
        const exitDuration = segment * 0.45
        const exitOverlap = segment * 0.15

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: PIN_SCROLL_END,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            scrub: 1,
          },
        })

        fragments.forEach((fragment, index) => {
          const segmentStart = index * segment

          if (index > 0) {
            timeline.to(
              fragments[index - 1],
              {
                yPercent: -105,
                ease: 'power3.in',
                duration: exitDuration,
              },
              segmentStart,
            )
          }

          timeline.fromTo(
            fragment,
            { yPercent: 105 },
            {
              yPercent: 0,
              ease: 'power3.out',
              duration: enterDuration,
            },
            index > 0 ? segmentStart + exitOverlap : segmentStart,
          )
        })

        const visual = visualRef.current

        if (visual) {
          gsap.fromTo(
            visual,
            { y: 0 },
            {
              y: -ABOUT_PARALLAX_MAX,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            },
          )
        }
      }

      void document.fonts.ready.then(() => {
        ScrollTrigger.refresh()
      })
    }, section)

    return () => {
      ctx.revert()
    }
  }, [isMobile, prefersReducedMotion, sectionRef, visualRef])
}
