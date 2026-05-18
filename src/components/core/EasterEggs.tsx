'use client'

import { useEffect } from 'react'

import { KonamiToast } from '@/components/core/KonamiToast'
import { LogoMark } from '@/components/core/LogoMark'
import { useHeroGyroEgg } from '@/hooks/useHeroGyroEgg'
import { useKonamiCode } from '@/hooks/useKonamiCode'
import { useKonamiEgg } from '@/hooks/useKonamiEgg'
import { logDevConsoleEgg } from '@/lib/devConsoleEgg'

export const EasterEggs = () => {
  const { trigger, toastVisible, toastPhase } = useKonamiEgg()

  useKonamiCode({ onComplete: trigger })
  useHeroGyroEgg()

  useEffect(() => {
    logDevConsoleEgg()
  }, [])

  return (
    <>
      <LogoMark />
      <KonamiToast visible={toastVisible} phase={toastPhase} />
    </>
  )
}
