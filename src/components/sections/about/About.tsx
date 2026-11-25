'use client'

import { useRef } from 'react'

import styles from './About.module.css'

import { useAboutReveal } from '@/components/sections/about/useAboutReveal'
import { Label } from '@/components/ui/Label'
import { personal } from '@/content/personal'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export const About = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const { prefersReducedMotion } = useReducedMotion()

  useAboutReveal({ sectionRef, prefersReducedMotion })

  return (
    <section
      ref={sectionRef}
      id="about"
      className={styles.section}
      aria-label="About"
    >
      <div className={styles.header}>
        <Label as="h2">About</Label>
      </div>

      <div className={styles.content}>
        <p data-about-reveal="" className={styles.lead}>
          {personal.about.lead}
        </p>
        {personal.about.paragraphs.map((paragraph) => (
          <p key={paragraph} data-about-reveal="" className={styles.paragraph}>
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  )
}
