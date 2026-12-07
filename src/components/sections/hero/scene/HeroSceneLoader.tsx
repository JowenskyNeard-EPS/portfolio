'use client'

import { useCallback, useEffect, useState } from 'react'
import type { ComponentType } from 'react'

import dynamic from 'next/dynamic'

import { HeroSceneErrorBoundary } from '@/components/sections/hero/scene/HeroSceneErrorBoundary'
import { canUseWebGL2 } from '@/components/sections/hero/scene/canUseWebGL2'
import type { HeroSceneProps } from '@/components/sections/hero/scene/HeroScene'
import { useIsMobile } from '@/hooks/useBreakpoint'

import styles from './HeroSceneLoader.module.css'

// Rendering this throws, so a failed chunk reaches the error boundary's onFailure.
const SceneUnavailable: ComponentType<HeroSceneProps> = () => {
  throw new Error('Hero scene chunk failed to load')
}

const reportSceneLoadError = (error: unknown): void => {
  if (process.env.NODE_ENV === 'development') {
    console.warn('Hero scene failed to load; showing poster.', error)
  }
}

const HeroScene = dynamic(
  () =>
    import('@/components/sections/hero/scene/HeroScene')
      .then((mod) => ({ default: mod.HeroScene }))
      .catch((error: unknown) => {
        reportSceneLoadError(error)
        return { default: SceneUnavailable }
      }),
  { ssr: false },
)

const IDLE_TIMEOUT_MS = 2000
const IDLE_FALLBACK_DELAY_MS = 200

const scheduleAfterFirstPaint = (callback: () => void): (() => void) => {
  if (typeof window.requestIdleCallback === 'function') {
    const idleHandle = window.requestIdleCallback(callback, {
      timeout: IDLE_TIMEOUT_MS,
    })

    return () => {
      window.cancelIdleCallback(idleHandle)
    }
  }

  const timeoutHandle = window.setTimeout(callback, IDLE_FALLBACK_DELAY_MS)

  return () => {
    window.clearTimeout(timeoutHandle)
  }
}

export const HeroSceneLoader = () => {
  const [isSceneRequested, setIsSceneRequested] = useState(false)
  const [isSceneReady, setIsSceneReady] = useState(false)
  const [hasSceneFailed, setHasSceneFailed] = useState(false)
  const isMobile = useIsMobile()

  useEffect(() => {
    if (isMobile) {
      return undefined
    }

    return scheduleAfterFirstPaint(() => {
      const canRenderScene = canUseWebGL2()

      setIsSceneRequested(canRenderScene)
      setHasSceneFailed(!canRenderScene)
    })
  }, [isMobile])

  const handleFirstFrame = useCallback(() => {
    setIsSceneReady(true)
  }, [])

  const handleSceneFailure = useCallback(() => {
    setHasSceneFailed(true)
  }, [])

  const shouldRenderScene = isSceneRequested && !isMobile && !hasSceneFailed
  const shouldHidePoster = isSceneReady && !hasSceneFailed
  const posterClassName = shouldHidePoster
    ? `${styles.poster} ${styles.posterHidden}`
    : styles.poster

  return (
    <div className={styles.root} aria-hidden="true">
      <div
        className={posterClassName}
        data-poster={hasSceneFailed ? 'full' : undefined}
      />
      {shouldRenderScene ? (
        <HeroSceneErrorBoundary onFailure={handleSceneFailure}>
          <HeroScene
            onFirstFrame={handleFirstFrame}
            onContextLost={handleSceneFailure}
          />
        </HeroSceneErrorBoundary>
      ) : null}
    </div>
  )
}
