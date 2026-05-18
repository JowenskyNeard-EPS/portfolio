'use client'

import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

import styles from './WorkSlide.module.css'

import { Tag } from '@/components/ui/Tag'
import type { Project } from '@/content/work'
import { useCursor } from '@/hooks/useCursor'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useSound } from '@/hooks/useSound'
import { CURSOR_STATES } from '@/lib/cursor'
import { Flip } from '@/lib/gsap'
import { setFlipState, setSkipNextTransition } from '@/lib/flipState'
import { IMAGE_BLUR_DATA_URL } from '@/lib/imagePlaceholder'
import { registerWorkSlide } from '@/components/sections/work/workSlideRefs'

interface WorkSlideProps {
  project: Project
  index: number
  total: number
}

const isVideoPath = (path: string): boolean =>
  path.endsWith('.mp4') || path.endsWith('.webm')

const formatCounter = (index: number, total: number): string =>
  `[${String(index + 1).padStart(2, '0')}/${String(total).padStart(2, '0')}]`

export const WorkSlide = ({ project, index, total }: WorkSlideProps) => {
  const router = useRouter()
  const slideRef = useRef<HTMLButtonElement | null>(null)
  const [isSettled, setIsSettled] = useState(false)
  const { prefersReducedMotion } = useReducedMotion()
  const { setState } = useCursor()
  const { playSound } = useSound()

  useEffect(() => {
    const slide = slideRef.current
    if (!slide) {
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.55) {
          setIsSettled(true)
        }
      },
      { threshold: [0.55] },
    )

    observer.observe(slide)

    return () => {
      observer.disconnect()
    }
  }, [])

  const handlePointerEnter = (): void => {
    setState(CURSOR_STATES.project)
    playSound('project:hover')
  }

  const handlePointerLeave = (): void => {
    setState(CURSOR_STATES.default)
  }

  const handleClick = (): void => {
    const slide = slideRef.current
    if (!slide) {
      return
    }

    if (prefersReducedMotion) {
      router.push(`/work/${project.id}`)
      return
    }

    const state = Flip.getState(slide)
    setFlipState(state)
    setSkipNextTransition(true)

    Flip.to(state, {
      duration: 0.7,
      ease: 'power3.inOut',
      absolute: true,
      scale: true,
      simple: true,
      onComplete: () => {
        router.push(`/work/${project.id}`)
      },
    })
  }

  const slideClassName = [
    styles.slide,
    isSettled ? styles.settled : '',
    prefersReducedMotion ? styles.reduced : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <button
      ref={(element) => {
        slideRef.current = element
        registerWorkSlide(project.id, element)
      }}
      type="button"
      className={slideClassName}
      data-project-id={project.id}
      aria-label={project.title}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onClick={handleClick}
    >
      {isVideoPath(project.visual) ? (
        <video
          className={styles.visual}
          src={isSettled ? project.visual : undefined}
          preload="none"
          autoPlay={isSettled}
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
          priority={index === 0}
          loading={index === 0 ? undefined : 'lazy'}
          placeholder="blur"
          blurDataURL={IMAGE_BLUR_DATA_URL}
          sizes="100vw"
        />
      )}
      <span className={styles.overlay} aria-hidden="true" />
      <span className={styles.counter}>{formatCounter(index, total)}</span>
      <div className={styles.content}>
        <h3 className={styles.title}>{project.title}</h3>
        <div className={styles.rule} aria-hidden="true" />
        <p className={styles.description}>{project.description}</p>
        <p className={styles.year}>{project.year}</p>
        <div className={styles.tags}>
          {project.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
      </div>
    </button>
  )
}
