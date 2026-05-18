'use client'

import { useEffect, useRef } from 'react'

import styles from './About.module.css'

import { AboutText } from '@/components/sections/AboutText'
import { AboutVisual } from '@/components/sections/AboutVisual'
import { Label } from '@/components/ui/Label'
import { useCoarsePointer } from '@/hooks/useCoarsePointer'
import { useCursor } from '@/hooks/useCursor'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useSectionEnterSound } from '@/hooks/useSectionEnterSound'
import { CURSOR_STATES } from '@/lib/cursor'
import { gsap, ScrollTrigger } from '@/lib/gsap'

const ABOUT_PARALLAX_MAX = 60

export const About = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const pinRef = useRef<HTMLDivElement>(null)
  const visualRef = useRef<HTMLButtonElement>(null)
  const { prefersReducedMotion } = useReducedMotion()
  const { setState } = useCursor()
  const isCoarsePointer = useCoarsePointer()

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
        start: 'top 80%',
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

      ScrollTrigger.create({
        trigger: section,
        start: 'top 80%',
        end: 'bottom 20%',
        pin,
        pinSpacing: true,
      })

      const fragments = pin.querySelectorAll<HTMLElement>('[data-fragment-inner]')

      gsap.fromTo(
        fragments,
        { yPercent: 100 },
        {
          yPercent: 0,
          ease: 'power3.out',
          stagger: 0.15,
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            end: 'bottom 30%',
            scrub: 1,
          },
        },
      )

      const visual = visualRef.current

      if (visual && !isCoarsePointer) {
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
    }, section)

    return () => {
      ctx.revert()
    }
  }, [isCoarsePointer, prefersReducedMotion])

  return (
    <section
      ref={sectionRef}
      className={`${styles.section} ${prefersReducedMotion ? styles.reduced : ''}`}
      aria-label="About"
    >
      <div ref={pinRef} className={styles.grid}>
        <div className={styles.left}>
          <Label>About</Label>
          <AboutText />
        </div>
        <div className={styles.right}>
          <AboutVisual visualRef={visualRef} />
        </div>
      </div>
    </section>
  )
}
