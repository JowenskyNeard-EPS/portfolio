'use client'

import { useEffect, useRef } from 'react'

import { KONAMI_SEQUENCE } from '@/components/core/easter-eggs/constants'

interface UseKonamiCodeOptions {
  onComplete: () => void
  enabled?: boolean
}

export const useKonamiCode = ({
  onComplete,
  enabled = true,
}: UseKonamiCodeOptions) => {
  const indexRef = useRef(0)
  const onCompleteRef = useRef(onComplete)

  useEffect(() => {
    onCompleteRef.current = onComplete
  }, [onComplete])

  useEffect(() => {
    if (!enabled) {
      return undefined
    }

    const handleKeyDown = (event: KeyboardEvent): void => {
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key
      const expected = KONAMI_SEQUENCE[indexRef.current]

      if (key === expected) {
        indexRef.current += 1

        if (indexRef.current >= KONAMI_SEQUENCE.length) {
          indexRef.current = 0
          onCompleteRef.current()
        }

        return
      }

      indexRef.current = key === KONAMI_SEQUENCE[0] ? 1 : 0
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [enabled])
}
