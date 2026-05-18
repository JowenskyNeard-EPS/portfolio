'use client'

import { useEffect, useRef } from 'react'

import styles from './Work.module.css'

import { WorkSlide } from '@/components/sections/work/WorkSlide'
import { projects } from '@/content/work'
import { useIsMobile } from '@/hooks/useBreakpoint'
import { useCursor } from '@/hooks/useCursor'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useWorkSectionKeys } from '@/components/sections/work/useWorkSectionKeys'
import { useSectionEnterSound } from '@/components/core/sound/useSectionEnterSound'
import { CURSOR_STATES } from '@/lib/cursor'
import { Flip, gsap, ScrollTrigger } from '@/lib/gsap'
import { consumeReverseFlipState } from '@/lib/flipState'
import { getWorkSlide } from '@/components/sections/work/workSlideRefs'

const getScrollWidth = (slideCount: number): number =>
  Math.max(0, slideCount - 1) * window.innerWidth

export const Work = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const hintRef = useRef<HTMLParagraphElement>(null)
  const isMobile = useIsMobile()
  const { prefersReducedMotion } = useReducedMotion()
  const { setState } = useCursor()
  const handleSectionKeyDown = useWorkSectionKeys({ sectionRef })

  useSectionEnterSound(sectionRef)

  useEffect(() => {
    setState(CURSOR_STATES.default)

    return () => {
      setState(CURSOR_STATES.default)
    }
  }, [setState])

  useEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    const hint = hintRef.current

    if (!section || !track || prefersReducedMotion || isMobile) {
      return undefined
    }

    const ctx = gsap.context(() => {
      const scrollDistance = getScrollWidth(projects.length)

      gsap.to(track, {
        x: () => -getScrollWidth(projects.length),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 1,
          start: 'top top',
          end: () => `+=${scrollDistance}`,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      })

      if (hint) {
        gsap.fromTo(
          hint,
          { x: 0, opacity: 1 },
          {
            x: -120,
            opacity: 0,
            ease: 'power2.inOut',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'top top',
              scrub: true,
            },
          },
        )
      }
    }, section)

    return () => {
      ctx.revert()
    }
  }, [isMobile, prefersReducedMotion])

  useEffect(() => {
    const section = sectionRef.current
    const payload = consumeReverseFlipState()

    if (!section || !payload || prefersReducedMotion) {
      return undefined
    }

    const slide = getWorkSlide(payload.projectId)

    if (!slide) {
      return undefined
    }

    Flip.from(payload.state, {
      targets: slide,
      duration: 0.7,
      ease: 'power3.inOut',
      absolute: true,
      scale: true,
      simple: true,
    })

    return undefined
  }, [prefersReducedMotion])

  const trackClassName = [
    styles.track,
    isMobile || prefersReducedMotion ? styles.stack : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <section
      id="work"
      ref={sectionRef}
      className={styles.section}
      aria-label="Work"
      onKeyDown={handleSectionKeyDown}
    >
      <p ref={hintRef} className={styles.hint} aria-label="Scroll to explore">
        scroll to explore →
      </p>
      <div ref={trackRef} className={trackClassName}>
        {projects.map((project, index) => (
          <WorkSlide
            key={project.id}
            project={project}
            index={index}
            total={projects.length}
          />
        ))}
      </div>
    </section>
  )
}
