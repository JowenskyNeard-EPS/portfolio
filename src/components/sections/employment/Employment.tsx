'use client'

import { useEffect, useRef } from 'react'

import dynamic from 'next/dynamic'

import { Label } from '@/components/ui/Label'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { gsap } from '@/lib/gsap'
import type { YearbookSpread } from '@/types/yearbook'

import styles from './Employment.module.css'

const Yearbook = dynamic(() =>
  import('@/components/ui/Yearbook').then((mod) => ({ default: mod.Yearbook })),
)

interface EmploymentProps {
  spreads: YearbookSpread[]
}

export const Employment = ({ spreads }: EmploymentProps) => {
  const sectionRef = useRef<HTMLElement>(null)
  const labelRef = useRef<HTMLDivElement>(null)
  const { prefersReducedMotion } = useReducedMotion()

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

      <div className={styles.yearbook}>
        <Yearbook label="Career chapters" spreads={spreads} />
      </div>
    </section>
  )
}
