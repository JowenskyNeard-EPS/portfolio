'use client'

import { useCallback, useEffect, useRef } from 'react'

import { gsap } from '@/lib/gsap'
import { LOGO_HOLD_MS, LOGO_VARIANT_COUNT } from '@/components/core/easter-eggs/constants'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useSound } from '@/hooks/useSound'

interface UseLogoHoldOptions {
  lettersRef: React.MutableRefObject<(HTMLSpanElement | null)[]>
  enabled?: boolean
}

export const useLogoHold = ({
  lettersRef,
  enabled = true,
}: UseLogoHoldOptions) => {
  const holdTimerRef = useRef<number | null>(null)
  const isAnimatingRef = useRef(false)
  const { prefersReducedMotion } = useReducedMotion()
  const { playSound } = useSound()

  const clearHoldTimer = useCallback(() => {
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current)
      holdTimerRef.current = null
    }
  }, [])

  const runVariant = useCallback(
    (variant: number) => {
      const letters = lettersRef.current.filter(
        (element): element is HTMLSpanElement => element !== null,
      )

      if (letters.length === 0) {
        return
      }

      const ctx = gsap.context(() => {
        const orbitRadius = 28
        const duration = 0.55

        gsap.to(letters, {
          x: (index) =>
            Math.cos((index / letters.length) * Math.PI * 2 + variant) *
            orbitRadius,
          y: (index) =>
            Math.sin((index / letters.length) * Math.PI * 2 + variant) *
            orbitRadius,
          rotation: variant % 2 === 0 ? 180 : -180,
          duration,
          ease: 'power2.inOut',
          stagger: 0.06,
        })

        const orders: number[][] = [
          [0, 1],
          [1, 0],
          [0, 1],
          [1, 0],
        ]
        const order = orders[variant % orders.length] ?? [0, 1]

        gsap.to(letters, {
          x: 0,
          y: 0,
          rotation: 0,
          duration,
          delay: duration,
          ease: 'power3.out',
          stagger: 0.05,
          onComplete: () => {
            const parent = letters[0]?.parentElement

            if (!parent) {
              isAnimatingRef.current = false
              return
            }

            const reordered = order
              .map((index) => letters[index])
              .filter((element): element is HTMLSpanElement => Boolean(element))

            reordered.forEach((element) => {
              parent.appendChild(element)
            })

            isAnimatingRef.current = false
          },
        })
      })

      return () => {
        ctx.revert()
      }
    },
    [lettersRef],
  )

  const trigger = useCallback(() => {
    if (isAnimatingRef.current || prefersReducedMotion) {
      return
    }

    isAnimatingRef.current = true
    playSound('easter:found')
    const variant = Date.now() % LOGO_VARIANT_COUNT
    runVariant(variant)
  }, [playSound, prefersReducedMotion, runVariant])

  const onPointerDown = useCallback(() => {
    if (!enabled || prefersReducedMotion || isAnimatingRef.current) {
      return
    }

    clearHoldTimer()
    holdTimerRef.current = window.setTimeout(() => {
      holdTimerRef.current = null
      trigger()
    }, LOGO_HOLD_MS)
  }, [clearHoldTimer, enabled, prefersReducedMotion, trigger])

  const onPointerUp = useCallback(() => {
    clearHoldTimer()
  }, [clearHoldTimer])

  useEffect(() => clearHoldTimer, [clearHoldTimer])

  return { onPointerDown, onPointerUp, onPointerLeave: onPointerUp }
}
