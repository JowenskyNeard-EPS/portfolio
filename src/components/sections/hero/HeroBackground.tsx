'use client'

import dynamic from 'next/dynamic'
import { useEffect, useRef } from 'react'

import styles from './Hero.module.css'

import { useIsMobile } from '@/hooks/useBreakpoint'
import { useGPUTier } from '@/hooks/useGPUTier'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { gsap } from '@/lib/gsap'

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

const RESOLVE_DELAY_S = 0.8
const RESOLVE_DURATION_S = 2.2

export const HeroBackground = () => {
  const wrapRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef(0)
  const { tier, isReady } = useGPUTier()
  const { prefersReducedMotion } = useReducedMotion()
  const isMobile = useIsMobile()
  const enableWebGL =
    isReady && tier >= 2 && !prefersReducedMotion && !isMobile

  useEffect(() => {
    if (prefersReducedMotion) {
      progressRef.current = 1
      return undefined
    }

    const progress = { value: 0 }
    const tween = gsap.to(progress, {
      value: 1,
      duration: RESOLVE_DURATION_S,
      delay: RESOLVE_DELAY_S,
      ease: 'power2.inOut',
      onUpdate: () => {
        progressRef.current = progress.value
      },
    })

    return () => {
      tween.kill()
    }
  }, [prefersReducedMotion])

  useEffect(() => {
    const wrap = wrapRef.current

    if (!wrap || enableWebGL) {
      return undefined
    }

    wrap.style.setProperty('--mouse-x', '-20%')
    wrap.style.setProperty('--mouse-y', '-20%')

    const handlePointerMove = (event: PointerEvent): void => {
      const x = (event.clientX / window.innerWidth) * 100
      const y = (event.clientY / window.innerHeight) * 100
      wrap.style.setProperty('--mouse-x', `${x}%`)
      wrap.style.setProperty('--mouse-y', `${y}%`)
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
    }
  }, [enableWebGL])

  return (
    <div ref={wrapRef} className={styles.backgroundWrap} aria-hidden="true">
      {enableWebGL ? (
        <GLCanvas>
          <HeroScene progressRef={progressRef} />
        </GLCanvas>
      ) : (
        <div className={styles.background} />
      )}
    </div>
  )
}
