'use client'

import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'

import { useLenis } from '@/hooks/useLenis'
import {
  disposeSoundEngine,
  ensureSoundEngine,
  fadeSoundMaster,
  playSoundEvent,
  readSoundPreference,
  writeSoundPreference,
  type SoundEvent,
} from '@/lib/sound'

export interface SoundContextValue {
  soundEnabled: boolean
  engineReady: boolean
  toggleSound: () => Promise<void>
  playSound: (event: SoundEvent) => void
}

export const SoundContext = createContext<SoundContextValue | null>(null)

const SCROLL_MILESTONE_STEP = 0.15

interface SoundProviderProps {
  children: ReactNode
}

export const SoundProvider = ({ children }: SoundProviderProps) => {
  const { lenis } = useLenis()
  const [soundEnabled, setSoundEnabled] = useState(false)
  const [engineReady, setEngineReady] = useState(false)
  const playedMilestonesRef = useRef<Set<number>>(new Set())

  useEffect(() => {
    setSoundEnabled(readSoundPreference())
  }, [])

  const startEngine = useCallback(async (): Promise<void> => {
    await ensureSoundEngine()

    const Tone = await import('tone')
    if (Tone.getContext().state !== 'running') {
      await Tone.start()
    }

    await fadeSoundMaster(1)
    setEngineReady(true)
  }, [])

  const stopEngine = useCallback(async (): Promise<void> => {
    if (engineReady) {
      await fadeSoundMaster(0)
    }

    setEngineReady(false)
  }, [engineReady])

  const toggleSound = useCallback(async (): Promise<void> => {
    if (soundEnabled && !engineReady) {
      await startEngine()
      return
    }

    if (soundEnabled) {
      await stopEngine()
      setSoundEnabled(false)
      writeSoundPreference(false)
      return
    }

    setSoundEnabled(true)
    writeSoundPreference(true)
    await startEngine()
  }, [engineReady, soundEnabled, startEngine, stopEngine])

  const playSound = useCallback(
    (event: SoundEvent): void => {
      if (!soundEnabled || !engineReady) {
        return
      }

      playSoundEvent(event)
    },
    [engineReady, soundEnabled],
  )

  useEffect(() => {
    if (!soundEnabled || !engineReady || !lenis) {
      return undefined
    }

    const handleScroll = (): void => {
      const limit = lenis.limit

      if (limit <= 0) {
        return
      }

      const progress = lenis.scroll / limit
      const milestone = Math.floor(progress / SCROLL_MILESTONE_STEP)

      if (milestone < 1 || playedMilestonesRef.current.has(milestone)) {
        return
      }

      playedMilestonesRef.current.add(milestone)
      playSound('ambient:note')
    }

    lenis.on('scroll', handleScroll)

    return () => {
      lenis.off('scroll', handleScroll)
    }
  }, [engineReady, lenis, playSound, soundEnabled])

  useEffect(() => {
    return () => {
      void disposeSoundEngine()
    }
  }, [])

  const value = useMemo<SoundContextValue>(
    () => ({
      soundEnabled,
      engineReady,
      toggleSound,
      playSound,
    }),
    [engineReady, playSound, soundEnabled, toggleSound],
  )

  return (
    <SoundContext.Provider value={value}>{children}</SoundContext.Provider>
  )
}
