'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

import styles from './Employment.module.css'

import { EmploymentItem } from '@/components/sections/employment/EmploymentItem'
import { Label } from '@/components/ui/Label'
import { employment } from '@/content/employment'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useSectionEnterSound } from '@/components/core/sound/useSectionEnterSound'
import { gsap } from '@/lib/gsap'

export const Employment = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const labelRef = useRef<HTMLDivElement>(null)
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const { prefersReducedMotion } = useReducedMotion()

  useSectionEnterSound(sectionRef)

  useEffect(() => {
    const section = sectionRef.current
    const label = labelRef.current

    if (!section || !label) {
      return undefined
    }

    if (prefersReducedMotion) {
      gsap.set(label, { opacity: 1 })
      return undefined
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        label,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 85%',
            once: true,
          },
        },
      )
    }, section)

    return () => {
      ctx.revert()
    }
  }, [prefersReducedMotion])

  const handleHover = useCallback((id: string | null) => {
    setHoveredId(id)
  }, [])

  const handleToggle = useCallback((id: string) => {
    setExpandedId((current) => (current === id ? null : id))
  }, [])

  return (
    <section
      ref={sectionRef}
      id="experience"
      className={`${styles.section} ${prefersReducedMotion ? styles.reduced : ''}`}
      aria-label="Experience"
    >
      <div ref={labelRef} className={styles.header}>
        <Label as="h2">Experience</Label>
      </div>

      <div className={styles.list}>
        {employment.map((entry) => (
          <EmploymentItem
            key={entry.id}
            entry={entry}
            interaction={{
              isDimmed: hoveredId !== null && hoveredId !== entry.id,
              isExpanded: expandedId === entry.id,
              onHover: handleHover,
              onToggle: handleToggle,
            }}
          />
        ))}
      </div>
    </section>
  )
}
