'use client'

import { useFrame } from '@react-three/fiber'

import type { DrawClock } from '@/components/sections/hero/scene/drawClock'
import type { SceneTimeUniform } from '@/types/scene'

const MAX_FRAME_DELTA = 0.1

interface SceneClockProps {
  timeUniform: SceneTimeUniform
  drawClock: DrawClock
  isAnimated: boolean
}

export const SceneClock = ({
  timeUniform,
  drawClock,
  isAnimated,
}: SceneClockProps) => {
  useFrame((_state, delta) => {
    drawClock.advance(delta)

    if (!isAnimated) {
      return
    }

    timeUniform.value += Math.min(delta, MAX_FRAME_DELTA)
  })

  return null
}
