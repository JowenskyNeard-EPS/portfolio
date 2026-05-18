'use client'

import { useLayoutEffect, useRef, useState } from 'react'

import styles from './Tooltip.module.css'

import type { Skill } from '@/content/skills'

interface TooltipProps {
  skill: Skill | null
  anchor: DOMRect | null
  visible: boolean
  note?: string
}

interface TooltipPosition {
  top: number
  left: number
}

const TOOLTIP_GAP = 12

export const Tooltip = ({ skill, anchor, visible, note }: TooltipProps) => {
  const tooltipRef = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState<TooltipPosition>({ top: 0, left: 0 })

  useLayoutEffect(() => {
    const tooltip = tooltipRef.current

    if (!tooltip || !anchor || !visible) {
      return
    }

    const { width, height } = tooltip.getBoundingClientRect()
    const viewportWidth = window.innerWidth
    const viewportHeight = window.innerHeight

    let top = anchor.top - height - TOOLTIP_GAP
    let left = anchor.left + anchor.width / 2 - width / 2

    if (top < 8) {
      top = anchor.bottom + TOOLTIP_GAP
    }

    if (left < 8) {
      left = 8
    }

    if (left + width > viewportWidth - 8) {
      left = viewportWidth - width - 8
    }

    if (top + height > viewportHeight - 8) {
      top = anchor.top - height - TOOLTIP_GAP
    }

    setPosition({ top, left })
  }, [anchor, skill, visible])

  if (!skill) {
    return null
  }

  const className = [styles.tooltip, visible ? styles.visible : '']
    .filter(Boolean)
    .join(' ')

  return (
    <div
      ref={tooltipRef}
      className={className}
      style={{
        top: `${position.top}px`,
        left: `${position.left}px`,
      }}
      role="tooltip"
      aria-hidden={!visible}
    >
      <p className={styles.name}>{skill.name}</p>
      {note ? (
        <p className={styles.meta}>{note}</p>
      ) : (
        <p className={styles.meta}>
          {skill.years} {skill.years === 1 ? 'year' : 'years'} · {skill.context}
        </p>
      )}
    </div>
  )
}
