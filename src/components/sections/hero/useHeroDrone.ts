'use client'

import { useEffect } from 'react'

import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useSound } from '@/hooks/useSound'

export const useHeroDrone = (): void => {
  const { soundEnabled, engineReady, playSound } = useSound()
  const { prefersReducedMotion } = useReducedMotion()

  useEffect(() => {
    if (!soundEnabled || !engineReady || prefersReducedMotion) {
      return undefined
    }

    playSound('hero:drone')

    const handleFadeout = (): void => {
      playSound('hero:drone:release')
    }

    window.addEventListener('hero:fadeout', handleFadeout)

    return () => {
      window.removeEventListener('hero:fadeout', handleFadeout)
      playSound('hero:drone:release')
    }
  }, [engineReady, playSound, prefersReducedMotion, soundEnabled])
}
