'use client'

import { useEffect, useRef } from 'react'

import {
  GYRO_FLAT_BETA_MAX,
  GYRO_FLAT_STABLE_MS,
  GYRO_FORMATION_HOLD_MS,
  HERO_FORMATION_DISSOLVE_MS,
} from '@/lib/easterEggs'
import { gsap } from '@/lib/gsap'
import { setHeroFormation } from '@/lib/heroFormation'
import { useCoarsePointer } from '@/hooks/useCoarsePointer'
import { useReducedMotion } from '@/hooks/useReducedMotion'

interface DeviceOrientationEventConstructor {
  requestPermission?: () => Promise<'granted' | 'denied' | 'default'>
}

const getOrientationConstructor = (): DeviceOrientationEventConstructor | null => {
  if (typeof window === 'undefined') {
    return null
  }

  return window.DeviceOrientationEvent as unknown as DeviceOrientationEventConstructor
}

export const useHeroGyroEgg = () => {
  const isCoarsePointer = useCoarsePointer()
  const { prefersReducedMotion } = useReducedMotion()
  const permissionRef = useRef<'unknown' | 'granted' | 'denied'>('unknown')
  const flatSinceRef = useRef<number | null>(null)
  const formationTimerRef = useRef<number | null>(null)
  const dissolveTimerRef = useRef<number | null>(null)
  const activeRef = useRef(false)

  useEffect(() => {
    if (!isCoarsePointer || prefersReducedMotion) {
      return undefined
    }

    const OrientationCtor = getOrientationConstructor()

    if (!OrientationCtor) {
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

    const handleOrientation = (event: DeviceOrientationEvent): void => {
      const beta = event.beta

      if (beta === null || Number.isNaN(beta)) {
        return
      }

      const isFlat = Math.abs(beta) < GYRO_FLAT_BETA_MAX

      if (!isFlat) {
        flatSinceRef.current = null

        if (activeRef.current) {
          clearFormationTimers()
          dissolve()
        }

        return
      }

      if (flatSinceRef.current === null) {
        flatSinceRef.current = Date.now()
        return
      }

      if (Date.now() - flatSinceRef.current >= GYRO_FLAT_STABLE_MS) {
        startFormation()
      }
    }

    const enableListening = (): void => {
      window.addEventListener('deviceorientation', handleOrientation)
    }

    const requestAccess = async (): Promise<void> => {
      if (permissionRef.current === 'denied') {
        return
      }

      if (typeof OrientationCtor.requestPermission === 'function') {
        try {
          const result = await OrientationCtor.requestPermission()
          permissionRef.current = result === 'granted' ? 'granted' : 'denied'

          if (result === 'granted') {
            enableListening()
          }
        } catch {
          permissionRef.current = 'denied'
        }

        return
      }

      permissionRef.current = 'granted'
      enableListening()
    }

    const handleFirstInteraction = (): void => {
      void requestAccess()
      window.removeEventListener('pointerdown', handleFirstInteraction)
    }

    window.addEventListener('pointerdown', handleFirstInteraction, {
      once: true,
      passive: true,
    })

    return () => {
      window.removeEventListener('pointerdown', handleFirstInteraction)
      window.removeEventListener('deviceorientation', handleOrientation)
      clearFormationTimers()
      setHeroFormation(0)
    }
  }, [isCoarsePointer, prefersReducedMotion])
}
