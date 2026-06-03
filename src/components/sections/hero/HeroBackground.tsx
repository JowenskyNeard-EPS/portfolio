'use client'

import dynamic from 'next/dynamic'
import { useEffect, type RefObject } from 'react'

import styles from './Hero.module.css'

import { useIsMobile } from '@/hooks/useBreakpoint'
import { useGPUTier } from '@/hooks/useGPUTier'
import { useReducedMotion } from '@/hooks/useReducedMotion'

const GLCanvas = dynamic(
  () =>
    import('@/components/gl/GLCanvas').then((module) => ({
      default: module.GLCanvas,
    })),
  { ssr: false },
)

const HeroScene = dynamic(
  () =>
    import('@/components/gl/HeroScene').then((module) => ({
      default: module.HeroScene,
    })),
  { ssr: false },
)

interface HeroBackgroundProps {
  progressRef: RefObject<number>
  sectionRef: RefObject<HTMLElement>
}

export const HeroBackground = ({
  progressRef,
  sectionRef,
}: HeroBackgroundProps) => {
  const { tier, isReady } = useGPUTier()
  const { prefersReducedMotion } = useReducedMotion()
  const isMobile = useIsMobile()
  const useWebGL =
    isReady && tier >= 2 && !prefersReducedMotion && !isMobile

  useEffect(() => {
    const section = sectionRef.current
    if (!section || useWebGL) {
      return undefined
    }

    section.style.setProperty('--mouse-x', '-20%')
    section.style.setProperty('--mouse-y', '-20%')

    const handlePointerMove = (event: PointerEvent): void => {
      const rect = section.getBoundingClientRect()
      const x = ((event.clientX - rect.left) / rect.width) * 100
      const y = ((event.clientY - rect.top) / rect.height) * 100
      section.style.setProperty('--mouse-x', `${x}%`)
      section.style.setProperty('--mouse-y', `${y}%`)
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
    }
  }, [sectionRef, useWebGL])

  if (useWebGL) {
    return (
      <div aria-hidden="true">
        <GLCanvas>
          <HeroScene progressRef={progressRef} />
        </GLCanvas>
      </div>
    )
  }

  return (
    <>
      <div className={styles.background} aria-hidden="true" />
      {!isMobile ? (
        <span className={styles.hiddenVersion} aria-hidden="true">
          v1.0.0
        </span>
      ) : null}
    </>
  )
}
