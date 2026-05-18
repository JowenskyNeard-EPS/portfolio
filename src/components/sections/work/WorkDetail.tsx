'use client'

import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useEffect, useRef } from 'react'

import styles from './WorkDetail.module.css'

import type { Project } from '@/content/work'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { Flip } from '@/lib/gsap'
import {
  consumeFlipState,
  setReverseFlipState,
} from '@/lib/flipState'
import { IMAGE_BLUR_DATA_URL } from '@/lib/imagePlaceholder'

interface WorkDetailProps {
  project: Project
}

const isVideoPath = (path: string): boolean =>
  path.endsWith('.mp4') || path.endsWith('.webm')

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
      <div ref={heroRef} className={styles.hero}>
        {isVideoPath(project.visual) ? (
          <video
            className={styles.visual}
            src={project.visual}
            preload="none"
            autoPlay
            muted
            loop
            playsInline
          />
        ) : (
          <Image
            className={styles.visual}
            src={project.visual}
            alt={project.title}
            fill
            priority
            placeholder="blur"
            blurDataURL={IMAGE_BLUR_DATA_URL}
            sizes="100vw"
          />
        )}
      </div>
      <div className={styles.body}>
        <h1 className={styles.title}>{project.title}</h1>
        <p className={styles.description}>{project.description}</p>
        <p className={styles.highlightsTitle}>Technical highlights</p>
        <ul className={styles.highlights}>
          {project.technicalHighlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
        <div className={styles.links}>
          {project.liveUrl ? (
            <a
              className={styles.link}
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`View live site for ${project.title}`}
            >
              Live site
            </a>
          ) : null}
          {project.repoUrl ? (
            <a
              className={styles.link}
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`View repository for ${project.title}`}
            >
              Repository
            </a>
          ) : null}
        </div>
      </div>
      <button
        type="button"
        className={styles.back}
        onClick={handleBack}
        aria-label="Back to work"
      >
        ← back
      </button>
    </article>
  )
}
