'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

const COPIED_VISIBLE_MS = 1200

export const useContactCopy = (email: string) => {
  const [copied, setCopied] = useState(false)
  const timeoutRef = useRef<number | null>(null)

  const clearCopiedTimer = useCallback(() => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
  }, [])

  const copyEmail = useCallback(
    async () => {
      try {
        await navigator.clipboard.writeText(email)
        setCopied(true)
        clearCopiedTimer()
        timeoutRef.current = window.setTimeout(() => {
          setCopied(false)
        }, COPIED_VISIBLE_MS)
      } catch {
        setCopied(false)
      }
    },
    [clearCopiedTimer, email],
  )

  useEffect(() => {
    return () => {
      clearCopiedTimer()
    }
  }, [clearCopiedTimer])

  return { copied, copyEmail }
}
