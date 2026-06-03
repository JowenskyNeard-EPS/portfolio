'use client'

import dynamic from 'next/dynamic'
import { useRef } from 'react'

import styles from './Skills.module.css'

import { SkillsMobileGraph } from '@/components/sections/skills/SkillsMobileGraph'
import { Label } from '@/components/ui/Label'
import { skills } from '@/content/skills'
import { useBreakpoint } from '@/hooks/useBreakpoint'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useSectionEnterSound } from '@/components/core/sound/useSectionEnterSound'

const SkillsGraph = dynamic(
  () =>
    import('@/components/sections/skills/SkillsGraph').then((mod) => ({
      default: mod.SkillsGraph,
    })),
  {
    ssr: false,
    loading: () => <div className={styles.graphLoading} aria-hidden="true" />,
  },
)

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
        <Label as="h2">Skills</Label>
      </div>

      {isMobile ? (
        <SkillsMobileGraph />
      ) : (
        <div className={styles.graph}>
          <SkillsGraph mode={mode} sectionRef={sectionRef} />
        </div>
      )}

      <ul className={styles.srOnly} aria-label="Skills list">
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
