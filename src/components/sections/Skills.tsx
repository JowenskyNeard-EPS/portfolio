'use client'

import { useRef } from 'react'

import styles from './Skills.module.css'

import { SkillsGraph } from '@/components/sections/SkillsGraph'
import { SkillsMobileGraph } from '@/components/sections/SkillsMobileGraph'
import { Label } from '@/components/ui/Label'
import { skills } from '@/content/skills'
import { useBreakpoint } from '@/hooks/useBreakpoint'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useSectionEnterSound } from '@/hooks/useSectionEnterSound'

export const Skills = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const breakpoint = useBreakpoint()
  const { prefersReducedMotion } = useReducedMotion()
  const isMobile = breakpoint === 'mobile'
  const isStatic = prefersReducedMotion || breakpoint === 'tablet'
  const mode = isStatic ? 'static' : 'interactive'

  useSectionEnterSound(sectionRef)

  return (
    <section
      ref={sectionRef}
      id="skills"
      className={`${styles.section} ${isMobile || isStatic ? styles.static : ''}`}
      aria-label="Skills"
    >
      <div className={styles.header}>
        <Label>Skills</Label>
      </div>

      {isMobile ? (
        <SkillsMobileGraph />
      ) : (
        <SkillsGraph mode={mode} sectionRef={sectionRef} />
      )}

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
