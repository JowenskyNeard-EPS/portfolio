'use client'

import { useCallback, useEffect, type KeyboardEvent } from 'react'

interface UseSkillsGraphKeysOptions {
  focusedId: string | null
  onFocusNode: (id: string) => void
  onClearFocus: () => void
  onActivateNode: (id: string) => void
}

export const useSkillsGraphKeys = ({
  focusedId,
  onFocusNode,
  onClearFocus,
  onActivateNode,
}: UseSkillsGraphKeysOptions) => {
  const handleNodeKeyDown = useCallback(
    (event: KeyboardEvent<SVGGElement>, id: string) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        onActivateNode(id)
      }
    },
    [onActivateNode],
  )

  useEffect(() => {
    if (!focusedId) {
      return undefined
    }

    const handleEscape = (event: Event): void => {
      if (event instanceof KeyboardEvent && event.key === 'Escape') {
        onClearFocus()
      }
    }

    window.addEventListener('keydown', handleEscape)

    return () => {
      window.removeEventListener('keydown', handleEscape)
    }
  }, [focusedId, onClearFocus])

  return {
    handleNodeFocus: onFocusNode,
    handleNodeBlur: onClearFocus,
    handleNodeKeyDown,
  }
}
