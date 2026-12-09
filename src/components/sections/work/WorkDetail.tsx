'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useRef } from 'react'

import styles from './WorkDetail.module.css'

import { WorkDetailMetrics } from '@/components/sections/work/WorkDetailMetrics'
import { WorkDetailVisual } from '@/components/sections/work/WorkDetailVisual'
import type { Project } from '@/content/work'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { Flip } from '@/lib/gsap'
import {
  consumeFlipState,
  setReverseFlipState,
} from '@/lib/flipState'

interface WorkDetailProps {
  project: Project
}

const EXTERNAL_HREF = /^(https?:)?\/\//

export const WorkDetail = ({ project }: WorkDetailProps) => {
  const router = useRouter()
  const pageRef = useRef<HTMLElement>(null)
  const heroRef = useRef<HTMLDivElement>(null)
  const { prefersReducedMotion } = useReducedMotion()

  useEffect(() => {
    const page = pageRef.current
    const hero = heroRef.current

    if (!page || !hero || prefersReducedMotion) {
      return undefined
    }

    const state = consumeFlipState()

    if (!state) {
      return undefined
    }

    Flip.from(state, {
      targets: hero,
      duration: 0.7,
      ease: 'power3.inOut',
      absolute: true,
      scale: true,
      simple: true,
    })

    return undefined
  }, [prefersReducedMotion])

  const handleBack = (): void => {
    const hero = heroRef.current

    if (!hero || prefersReducedMotion) {
      router.back()
      return
    }

    const state = Flip.getState(hero)
    setReverseFlipState(state, project.id)
    router.back()
  }

  return (
    <article ref={pageRef} className={styles.page}>
      {project.visual ? (
        <div ref={heroRef} className={styles.hero}>
          <WorkDetailVisual
            src={project.visual}
            alt={project.title}
            className={styles.visual}
          />
        </div>
      ) : null}
      <div className={styles.body}>
        <button
          type="button"
          className={styles.back}
          onClick={handleBack}
          aria-label="Back to work"
        >
          ← back
        </button>
        <h1 className={styles.title}>{project.title}</h1>
        <p className={styles.description}>{project.description}</p>
        <WorkDetailMetrics metrics={project.metrics} />
        <h2 className={styles.highlightsTitle}>Why it matters</h2>
        <p className={styles.description}>{project.whyItMatters}</p>
        <h2 className={styles.highlightsTitle}>Technical highlights</h2>
        <ul className={styles.highlights}>
          {project.technicalHighlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
        <div className={styles.links}>
          {project.links?.map((link) =>
            EXTERNAL_HREF.test(link.href) ? (
              <a
                key={link.href}
                className={styles.link}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${link.label}, opens in a new tab`}
              >
                {link.label}
              </a>
            ) : (
              <a key={link.href} className={styles.link} href={link.href}>
                {link.label}
              </a>
            ),
          )}
        </div>
      </div>
    </article>
  )
}
