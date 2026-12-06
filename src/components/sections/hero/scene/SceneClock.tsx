'use client'

import { useFrame } from '@react-three/fiber'

import type { SceneTimeUniform } from '@/types/scene'

const MAX_FRAME_DELTA = 0.1

interface SceneClockProps {
  timeUniform: SceneTimeUniform
  isAnimated: boolean
}

export const SceneClock = ({ timeUniform, isAnimated }: SceneClockProps) => {
  useFrame((_state, delta) => {
    if (!isAnimated) {
      return
    }

    timeUniform.value += Math.min(delta, MAX_FRAME_DELTA)
  })

  return null
}
