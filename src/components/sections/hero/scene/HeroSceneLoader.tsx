'use client'

import { useEffect, useState } from 'react'

import dynamic from 'next/dynamic'

import { HeroSceneErrorBoundary } from '@/components/sections/hero/scene/HeroSceneErrorBoundary'
import { canUseWebGL2 } from '@/components/sections/hero/scene/canUseWebGL2'
import { useIsMobile } from '@/hooks/useBreakpoint'

import styles from './HeroSceneLoader.module.css'

const SceneUnavailable = () => null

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
  const isMobile = useIsMobile()

  useEffect(() => {
    if (isMobile) {
      return undefined
    }

    return scheduleAfterFirstPaint(() => {
      setIsSceneRequested(canUseWebGL2())
    })
  }, [isMobile])

  const shouldRenderScene = isSceneRequested && !isMobile

  return (
    <div className={styles.root} aria-hidden="true">
      <div className={styles.poster} />
      {shouldRenderScene ? (
        <HeroSceneErrorBoundary>
          <HeroScene />
        </HeroSceneErrorBoundary>
      ) : null}
    </div>
  )
}
