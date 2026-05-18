'use client'

import { useEffect, useRef, useState } from 'react'

import styles from './Skills.module.css'

import { SkillsGraph } from '@/components/sections/SkillsGraph'
import { Label } from '@/components/ui/Label'
import { skills } from '@/content/skills'
import { useCoarsePointer } from '@/hooks/useCoarsePointer'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useSectionEnterSound } from '@/hooks/useSectionEnterSound'

const MOBILE_QUERY = '(max-width: 767px)'

export const Skills = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const [isMobile, setIsMobile] = useState(false)
  const { prefersReducedMotion } = useReducedMotion()
  const isCoarsePointer = useCoarsePointer()

  const isStatic = prefersReducedMotion || isCoarsePointer || isMobile
  const mode = isStatic ? 'static' : 'interactive'

  useSectionEnterSound(sectionRef)

  useEffect(() => {
    const mediaQuery = window.matchMedia(MOBILE_QUERY)

    const update = (): void => {
      setIsMobile(mediaQuery.matches)
    }

    update()
    mediaQuery.addEventListener('change', update)

    return () => {
      mediaQuery.removeEventListener('change', update)
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="skills"
      className={`${styles.section} ${isStatic ? styles.static : ''}`}
      aria-label="Skills"
    >
      <div className={styles.header}>
        <Label>Skills</Label>
      </div>

      <SkillsGraph mode={mode} sectionRef={sectionRef} />

      <ul className={styles.srOnly}>
        {skills.map((skill) => (
          <li key={skill.id}>
            {skill.name} — {skill.years}{' '}
            {skill.years === 1 ? 'year' : 'years'}: {skill.context}
          </li>
        ))}
      </ul>
    </section>
  )
}
