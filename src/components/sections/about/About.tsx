'use client'

import { useEffect, useRef } from 'react'

import styles from './About.module.css'

import { AboutText } from '@/components/sections/about/AboutText'
import { AboutVisual } from '@/components/sections/about/AboutVisual'
import { useAboutScroll } from '@/components/sections/about/useAboutScroll'
import { Label } from '@/components/ui/Label'
import { useBreakpoint } from '@/hooks/useBreakpoint'
import { useCursor } from '@/hooks/useCursor'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useSectionEnterSound } from '@/components/core/sound/useSectionEnterSound'
import { CURSOR_STATES } from '@/lib/cursor'

export const About = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const visualRef = useRef<HTMLButtonElement>(null)
  const { prefersReducedMotion } = useReducedMotion()
  const breakpoint = useBreakpoint()
  const isMobile = breakpoint === 'mobile'
  const { setState } = useCursor()

  useSectionEnterSound(sectionRef)

  useAboutScroll({
    sectionRef,
    visualRef,
    isMobile,
    prefersReducedMotion,
  })

  useEffect(() => {
    setState(CURSOR_STATES.default)

    return () => {
      setState(CURSOR_STATES.default)
    }
  }, [setState])

  const sectionClassName = [
    styles.section,
    prefersReducedMotion ? styles.reduced : '',
    isMobile ? styles.mobile : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <section ref={sectionRef} className={sectionClassName} aria-label="About">
      <div className={styles.grid}>
        <div className={styles.left}>
          <Label as="h2">About</Label>
          <AboutText
            variant={isMobile || prefersReducedMotion ? 'stacked' : 'pinned'}
          />
        </div>
        <div className={styles.right}>
          <AboutVisual visualRef={visualRef} />
        </div>
      </div>
    </section>
  )
}
