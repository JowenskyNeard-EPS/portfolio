'use client'

import { useEffect, useRef } from 'react'

import { useFrame, useThree } from '@react-three/fiber'

import { useFinePointer } from '@/components/core/cursor/useFinePointer'
import {
  BASE_CAMERA_X,
  BASE_CAMERA_Y,
  BASE_CAMERA_Z,
  DOLLY_Y,
  DOLLY_Z,
  MAX_FRAME_DELTA,
  PARALLAX_X,
  PARALLAX_Y_DOWN,
  SETTLE_EPSILON,
  SMOOTHING,
} from '@/components/sections/hero/scene/cameraRigConstants'
import {
  clamp,
  lerp,
  smoothstep,
} from '@/components/sections/hero/scene/sceneConstants'

const damp = (current: number, target: number, factor: number): number => {
  const next = current + (target - current) * factor
  return Math.abs(target - next) < SETTLE_EPSILON ? target : next
}

export const CameraRig = () => {
  const camera = useThree((state) => state.camera)
  const isFinePointer = useFinePointer()
  const pointerTarget = useRef({ x: 0, y: 0 })
  const smoothed = useRef({ x: 0, down: 0, dolly: 0 })

  useEffect(() => {
    if (!isFinePointer) {
      return undefined
    }

    const target = pointerTarget.current

    const handlePointerMove = (event: PointerEvent): void => {
      target.x = clamp((event.clientX / window.innerWidth) * 2 - 1, -1, 1)
      target.y = clamp((event.clientY / window.innerHeight) * 2 - 1, -1, 1)
    }

    const handlePointerRest = (): void => {
      target.x = 0
      target.y = 0
    }

    const handleVisibilityChange = (): void => {
      if (document.hidden) {
        handlePointerRest()
      }
    }

    const rootElement = document.documentElement

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('blur', handlePointerRest)
    document.addEventListener('visibilitychange', handleVisibilityChange)
    rootElement.addEventListener('pointerleave', handlePointerRest)
    rootElement.addEventListener('mouseleave', handlePointerRest)

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('blur', handlePointerRest)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      rootElement.removeEventListener('pointerleave', handlePointerRest)
      rootElement.removeEventListener('mouseleave', handlePointerRest)
      handlePointerRest()
    }
  }, [isFinePointer])

  useEffect(() => {
    return () => {
      camera.position.set(BASE_CAMERA_X, BASE_CAMERA_Y, BASE_CAMERA_Z)
    }
  }, [camera])

  useFrame((state, delta) => {
    const target = pointerTarget.current
    const current = smoothed.current
    const heroHeight = state.size.height
    const factor = 1 - Math.exp(-Math.min(delta, MAX_FRAME_DELTA) * SMOOTHING)
    const scrollProgress =
      heroHeight > 0 ? clamp(window.scrollY / heroHeight, 0, 1) : 0

    current.x = damp(current.x, target.x, factor)
    current.down = damp(current.down, Math.max(0, target.y), factor)
    current.dolly = damp(current.dolly, scrollProgress, factor)

    const dollyAmount = smoothstep(current.dolly)
    const parallaxDrop = current.down * PARALLAX_Y_DOWN

    state.camera.position.set(
      BASE_CAMERA_X + current.x * PARALLAX_X,
      lerp(BASE_CAMERA_Y, DOLLY_Y, dollyAmount) - parallaxDrop,
      lerp(BASE_CAMERA_Z, DOLLY_Z, dollyAmount),
    )
  })

  return null
}
