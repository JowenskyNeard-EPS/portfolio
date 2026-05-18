'use client'

import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useRef, type ReactNode } from 'react'

import { useMousePosition } from '@/hooks/useMousePosition'
import { useIsMobile } from '@/hooks/useBreakpoint'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { MAGNETIC_RADIUS, MAGNETIC_SPRING } from '@/lib/cursor'

interface MagneticProps {
  children: ReactNode
}

export const Magnetic = ({ children }: MagneticProps) => {
  const { prefersReducedMotion } = useReducedMotion()
  const isMobile = useIsMobile()
  const mouseRef = useMousePosition()
  const wrapperRef = useRef<HTMLDivElement>(null)
  const offsetX = useMotionValue(0)
  const offsetY = useMotionValue(0)
  const springX = useSpring(offsetX, MAGNETIC_SPRING)
  const springY = useSpring(offsetY, MAGNETIC_SPRING)

  useEffect(() => {
    if (prefersReducedMotion || isMobile) {
      offsetX.set(0)
      offsetY.set(0)
      return undefined
    }

    let frameId = 0

    const tick = (): void => {
      const wrapper = wrapperRef.current
      if (!wrapper) {
        frameId = window.requestAnimationFrame(tick)
        return
      }

      const rect = wrapper.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      const mouse = mouseRef.current ?? { x: 0, y: 0 }
      const deltaX = mouse.x - centerX
      const deltaY = mouse.y - centerY
      const distance = Math.hypot(deltaX, deltaY)

      if (distance < MAGNETIC_RADIUS && distance > 0) {
        const pull = (MAGNETIC_RADIUS - distance) / MAGNETIC_RADIUS
        offsetX.set((deltaX / distance) * pull * 24)
        offsetY.set((deltaY / distance) * pull * 24)
      } else {
        offsetX.set(0)
        offsetY.set(0)
      }

      frameId = window.requestAnimationFrame(tick)
    }

    frameId = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(frameId)
    }
  }, [isMobile, mouseRef, offsetX, offsetY, prefersReducedMotion])

  return (
    <motion.div
      ref={wrapperRef}
      style={{ x: springX, y: springY }}
    >
      {children}
    </motion.div>
  )
}
