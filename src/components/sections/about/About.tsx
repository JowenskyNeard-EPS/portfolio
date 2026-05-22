'use client'

import { useEffect, useRef } from 'react'

import styles from './About.module.css'

import { AboutText } from '@/components/sections/about/AboutText'
import { AboutVisual } from '@/components/sections/about/AboutVisual'
import { Label } from '@/components/ui/Label'
import { useBreakpoint } from '@/hooks/useBreakpoint'
import { useCursor } from '@/hooks/useCursor'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useSectionEnterSound } from '@/components/core/sound/useSectionEnterSound'
import { CURSOR_STATES } from '@/lib/cursor'
import { gsap, ScrollTrigger } from '@/lib/gsap'

const ABOUT_PARALLAX_MAX = 60

export const About = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const pinRef = useRef<HTMLDivElement>(null)
  const visualRef = useRef<HTMLButtonElement>(null)
  const { prefersReducedMotion } = useReducedMotion()
  const breakpoint = useBreakpoint()
  const isMobile = breakpoint === 'mobile'
  const { setState } = useCursor()

  useSectionEnterSound(sectionRef)

  useEffect(() => {
    setState(CURSOR_STATES.default)

    return () => {
      setState(CURSOR_STATES.default)
    }
  }, [setState])

  useEffect(() => {
    const section = sectionRef.current
    const pin = pinRef.current

    if (!section || !pin || prefersReducedMotion) {
      return undefined
    }

    const ctx = gsap.context(() => {
      const warmBackground = gsap.to(section, {
        backgroundColor: 'var(--color-warm)',
        duration: 1.2,
        ease: 'power2.inOut',
        paused: true,
      })

      const coolBackground = gsap.to(section, {
        backgroundColor: 'var(--color-void)',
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

      const fragments = pin.querySelectorAll<HTMLElement>('[data-fragment-inner]')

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
        const pinScroll = {
          trigger: section,
          start: 'top top',
          end: '+=150%',
          anticipatePin: 1,
          invalidateOnRefresh: true,
        } as const

        ScrollTrigger.create({
          ...pinScroll,
          pin: true,
        })

        gsap.fromTo(
          fragments,
          { yPercent: 100 },
          {
            yPercent: 0,
            ease: 'power3.out',
            stagger: 0.15,
            scrollTrigger: {
              ...pinScroll,
              scrub: 1,
            },
          },
        )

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
    }, section)

    return () => {
      ctx.revert()
    }
  }, [breakpoint, isMobile, prefersReducedMotion])

  const sectionClassName = [
    styles.section,
    prefersReducedMotion ? styles.reduced : '',
    isMobile ? styles.mobile : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <section ref={sectionRef} className={sectionClassName} aria-label="About">
      <div ref={pinRef} className={styles.grid}>
        <div className={styles.left}>
          <Label as="h2">About</Label>
          <AboutText />
        </div>
        <div className={styles.right}>
          <AboutVisual visualRef={visualRef} />
        </div>
      </div>
    </section>
  )
}