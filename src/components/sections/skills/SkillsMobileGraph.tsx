'use client'

import { useEffect, useRef, useState } from 'react'

import styles from './SkillsMobileGraph.module.css'

import { Tooltip } from '@/components/ui/Tooltip'
import { skills } from '@/content/skills'
import type { Skill, SkillCategory } from '@/content/skills'
import { CATEGORY_LABELS, SKILL_CATEGORIES } from '@/components/sections/skills/skills-graph'

export const SkillsMobileGraph = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const nodeRefs = useRef<Map<string, HTMLButtonElement>>(new Map())
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [tooltipAnchor, setTooltipAnchor] = useState<DOMRect | null>(null)

  const activeSkill: Skill | null = selectedId
    ? (skills.find((skill) => skill.id === selectedId) ?? null)
    : null

  const registerNodeRef = (id: string, element: HTMLButtonElement | null): void => {
    if (element) {
      nodeRefs.current.set(id, element)
      return
    }

    nodeRefs.current.delete(id)
  }

  useEffect(() => {
    if (!selectedId) {
      setTooltipAnchor(null)
      return
    }

    setTooltipAnchor(
      nodeRefs.current.get(selectedId)?.getBoundingClientRect() ?? null,
    )
  }, [selectedId])

  useEffect(() => {
    if (!selectedId) {
      return undefined
    }

    const handlePointerDown = (event: PointerEvent): void => {
      const target = event.target as Node
      const container = containerRef.current

      if (!container?.contains(target)) {
        setSelectedId(null)
        return
      }

      const tappedInsideNode = Array.from(nodeRefs.current.values()).some(
        (node) => node.contains(target),
      )

      if (!tappedInsideNode) {
        setSelectedId(null)
      }
    }

    window.addEventListener('pointerdown', handlePointerDown)

    return () => {
      window.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [selectedId])

  const handleSelect = (id: string): void => {
    setSelectedId((current) => (current === id ? null : id))
  }

  return (
    <div ref={containerRef} className={styles.root}>
      {SKILL_CATEGORIES.map((category: SkillCategory) => {
        const rowSkills = skills.filter((skill) => skill.category === category)

        if (rowSkills.length === 0) {
          return null
        }

        return (
          <div key={category} className={styles.row}>
            <p className={styles.rowLabel}>{CATEGORY_LABELS[category]}</p>
            <div className={styles.scrollRow} role="list">
              {rowSkills.map((skill) => {
                const isSelected = selectedId === skill.id

                return (
                  <button
                    key={skill.id}
                    type="button"
                    ref={(element) => registerNodeRef(skill.id, element)}
                    className={[
                      styles.node,
                      isSelected ? styles.nodeSelected : '',
                      skill.mastery >= 5 ? styles.nodeSignal : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    role="listitem"
                    aria-current={isSelected ? 'true' : undefined}
                    onClick={() => handleSelect(skill.id)}
                  >
                    {skill.name}
                  </button>
                )
              })}
            </div>
          </div>
        )
      })}

      <Tooltip
        skill={activeSkill}
        anchor={tooltipAnchor}
        visible={Boolean(activeSkill)}
      />
    </div>
  )
}
