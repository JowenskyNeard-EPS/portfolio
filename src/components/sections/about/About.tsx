'use client'

import { useRef } from 'react'

import styles from './About.module.css'

import { AboutText } from '@/components/sections/about/AboutText'
import { AboutVisual } from '@/components/sections/about/AboutVisual'
import { useAboutReveal } from '@/components/sections/about/useAboutReveal'
import { Label } from '@/components/ui/Label'
import { useBreakpoint } from '@/hooks/useBreakpoint'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export const About = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const { prefersReducedMotion } = useReducedMotion()
  const isMobile = useBreakpoint() === 'mobile'

  useAboutReveal({ sectionRef, prefersReducedMotion })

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
          <AboutText />
        </div>
        <div className={styles.right}>
          <AboutVisual />
        </div>
      </div>
    </section>
  )
}
