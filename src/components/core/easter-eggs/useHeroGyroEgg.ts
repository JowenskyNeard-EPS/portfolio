'use client'

import { useEffect, useRef } from 'react'

import {
  GYRO_FLAT_BETA_MAX,
  GYRO_FLAT_STABLE_MS,
  GYRO_FORMATION_HOLD_MS,
  HERO_FORMATION_DISSOLVE_MS,
} from '@/components/core/easter-eggs/constants'
import { gsap } from '@/lib/gsap'
import { setHeroFormation } from '@/components/sections/hero/heroFormation'
import { useBreakpoint } from '@/hooks/useBreakpoint'
import { useGyroscope } from '@/hooks/useGyroscope'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export const useHeroGyroEgg = () => {
  const breakpoint = useBreakpoint()
  const { prefersReducedMotion } = useReducedMotion()
  const { beta, supported, permissionGranted, requestPermission } =
    useGyroscope()
  const flatSinceRef = useRef<number | null>(null)
  const formationTimerRef = useRef<number | null>(null)
  const dissolveTimerRef = useRef<number | null>(null)
  const activeRef = useRef(false)
  const enabled = breakpoint === 'mobile' && !prefersReducedMotion && supported

  useEffect(() => {
    if (!enabled) {
      return undefined
    }

    const handleFirstInteraction = (): void => {
      void requestPermission()
      window.removeEventListener('pointerdown', handleFirstInteraction)
    }

    window.addEventListener('pointerdown', handleFirstInteraction, {
      once: true,
      passive: true,
    })

    return () => {
      window.removeEventListener('pointerdown', handleFirstInteraction)
    }
  }, [enabled, requestPermission])

  useEffect(() => {
    if (!enabled || !permissionGranted) {
      return undefined
    }

    const clearFormationTimers = (): void => {
      if (formationTimerRef.current !== null) {
        window.clearTimeout(formationTimerRef.current)
        formationTimerRef.current = null
      }

      if (dissolveTimerRef.current !== null) {
        window.clearTimeout(dissolveTimerRef.current)
        dissolveTimerRef.current = null
      }
    }

    const dissolve = (): void => {
      setHeroFormation(0)
      activeRef.current = false
      flatSinceRef.current = null
    }

    const startFormation = (): void => {
      if (activeRef.current) {
        return
      }

      activeRef.current = true
      const shapeMode = Date.now() % 2 === 0 ? 0 : 1
      const progress = { value: 0 }

      gsap.to(progress, {
        value: 1,
        duration: 0.6,
        ease: 'power2.out',
        onUpdate: () => {
          setHeroFormation(progress.value, shapeMode)
        },
      })

      formationTimerRef.current = window.setTimeout(() => {
        gsap.to(progress, {
          value: 0,
          duration: HERO_FORMATION_DISSOLVE_MS / 1000,
          ease: 'power2.in',
          onUpdate: () => {
            setHeroFormation(progress.value, shapeMode)
          },
          onComplete: dissolve,
        })
      }, GYRO_FORMATION_HOLD_MS)
    }

    if (beta === null || Number.isNaN(beta)) {
      return undefined
    }

    const isFlat = Math.abs(beta) < GYRO_FLAT_BETA_MAX

    if (!isFlat) {
      flatSinceRef.current = null

      if (activeRef.current) {
        clearFormationTimers()
        dissolve()
      }

      return () => {
        clearFormationTimers()
      }
    }

    if (flatSinceRef.current === null) {
      flatSinceRef.current = Date.now()
      return undefined
    }

    if (Date.now() - flatSinceRef.current >= GYRO_FLAT_STABLE_MS) {
      startFormation()
    }

    return () => {
      clearFormationTimers()
    }
  }, [beta, enabled, permissionGranted])

  useEffect(() => {
    return () => {
      setHeroFormation(0)
    }
  }, [])
}
