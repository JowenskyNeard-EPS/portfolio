'use client'

import { useEffect } from 'react'

import { KonamiToast } from '@/components/core/easter-eggs/KonamiToast'
import { LogoMark } from '@/components/core/layout/LogoMark'
import { useHeroGyroEgg } from '@/components/core/easter-eggs/useHeroGyroEgg'
import { useKonamiCode } from '@/components/core/easter-eggs/useKonamiCode'
import { useKonamiEgg } from '@/components/core/easter-eggs/useKonamiEgg'
import { logDevConsoleEgg } from '@/components/core/easter-eggs/devConsoleEgg'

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
