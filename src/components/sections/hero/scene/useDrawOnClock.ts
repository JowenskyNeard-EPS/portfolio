'use client'

import { useEffect, useState } from 'react'

import { DrawClock } from '@/components/sections/hero/scene/drawClock'
import type { SceneFrameloop } from '@/components/sections/hero/scene/useSceneActive'

const SKIP_EVENT_NAMES = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const

export const useDrawOnClock = (frameloop: SceneFrameloop): DrawClock => {
  const [drawClock] = useState(() => new DrawClock(frameloop === 'demand'))

  useEffect(() => {
    if (frameloop !== 'always') {
      drawClock.finish()
    }
  }, [drawClock, frameloop])

  useEffect(() => {
    if (drawClock.isComplete) {
      return undefined
    }

    const abortController = new AbortController()
    const handleSkip = (): void => {
      drawClock.skip()
      abortController.abort()
    }

    SKIP_EVENT_NAMES.forEach((eventName) => {
      window.addEventListener(eventName, handleSkip, {
        passive: true,
        signal: abortController.signal,
      })
    })
    drawClock.onComplete = () => {
      abortController.abort()
    }

    return () => {
      abortController.abort()
      drawClock.onComplete = null
    }
  }, [drawClock])

  return drawClock
}
