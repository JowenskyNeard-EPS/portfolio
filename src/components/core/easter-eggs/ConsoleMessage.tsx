'use client'

import { useEffect } from 'react'

import { logDevConsoleEgg } from '@/components/core/easter-eggs/devConsoleEgg'

export const ConsoleMessage = () => {
  useEffect(() => {
    logDevConsoleEgg()
  }, [])

  return null
}
