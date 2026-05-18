'use client'

import { useContext } from 'react'

import {
  SoundContext,
  type SoundContextValue,
} from '@/components/core/sound/SoundProvider'

export const useSound = (): SoundContextValue => {
  const context = useContext(SoundContext)

  if (!context) {
    throw new Error('useSound must be used within SoundProvider')
  }

  return context
}
