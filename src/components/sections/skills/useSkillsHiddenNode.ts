'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

import { personal } from '@/content/personal'
import {
  SKILLS_HIDDEN_PROXIMITY_PX,
  SKILLS_HIDDEN_REVEAL_MS,
} from '@/components/core/easter-eggs/constants'
import { gsap } from '@/lib/gsap'
import { useSound } from '@/hooks/useSound'

interface UseSkillsHiddenNodeOptions {
  width: number
  height: number
  enabled: boolean
}

export interface HiddenSkillNode {
  id: 'hidden'
  name: string
  note: string
  x: number
  y: number
  mastery: number
  category: 'systems'
  years: number
  context: string
}

const createHiddenNode = (x: number, y: number): HiddenSkillNode => ({
  id: 'hidden',
  name: personal.hiddenSkill,
  note: personal.hiddenSkillNote,
  x,
  y,
  mastery: 3,
  category: 'systems',
  years: 0,
  context: personal.hiddenSkillNote,
})

export const useSkillsHiddenNode = ({
  width,
  height,
  enabled,
}: UseSkillsHiddenNodeOptions) => {
  const centerX = width > 0 ? width / 2 : 0
  const centerY = height > 0 ? height / 2 : 0

  const [revealed, setRevealed] = useState(false)
  const [position, setPosition] = useState({ x: centerX, y: centerY })
  const nodeRef = useRef<SVGGElement | null>(null)
  const hasPlayedSoundRef = useRef(false)
  const { playSound } = useSound()

  useEffect(() => {
    setPosition({ x: centerX, y: centerY })
  }, [centerX, centerY])

  const hiddenNode = createHiddenNode(position.x, position.y)

  const isNearCenter = useCallback(
    (x: number, y: number): boolean => {
      const dx = x - centerX
      const dy = y - centerY
      return Math.hypot(dx, dy) <= SKILLS_HIDDEN_PROXIMITY_PX
    },
    [centerX, centerY],
  )

  const reveal = useCallback(() => {
    setRevealed(true)

    if (!hasPlayedSoundRef.current) {
      hasPlayedSoundRef.current = true
      playSound('easter:found')
    }
  }, [playSound])

  const hide = useCallback(() => {
    setRevealed(false)
    setPosition({ x: centerX, y: centerY })
    hasPlayedSoundRef.current = false
  }, [centerX, centerY])

  const onDragMove = useCallback(
    (x: number, y: number) => {
      if (!enabled || revealed) {
        return
      }

      if (isNearCenter(x, y)) {
        reveal()
      }
    },
    [enabled, isNearCenter, reveal, revealed],
  )

  const onHiddenPointerMove = useCallback(
    (x: number, y: number) => {
      setPosition({ x, y })

      if (!isNearCenter(x, y)) {
        hide()
      }
    },
    [hide, isNearCenter],
  )

  useEffect(() => {
    if (!enabled || !revealed) {
      return undefined
    }

    const element = nodeRef.current

    if (!element) {
      return undefined
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        element,
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: SKILLS_HIDDEN_REVEAL_MS / 1000,
          ease: 'power2.out',
        },
      )
    }, element)

    return () => {
      ctx.revert()
    }
  }, [enabled, revealed])

  return {
    hiddenNode,
    revealed,
    nodeRef,
    onDragMove,
    onHiddenPointerMove,
    hide,
  }
}
