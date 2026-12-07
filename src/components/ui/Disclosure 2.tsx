'use client'

import { Children, useId, useState, type ReactNode } from 'react'

import { motion } from 'framer-motion'

import {
  itemVariants,
  panelVariants,
  reducedItemVariants,
  reducedPanelVariants,
} from '@/components/ui/disclosureMotion'
import { useReducedMotion } from '@/hooks/useReducedMotion'

import styles from './Disclosure.module.css'

interface DisclosureProps {
  label: string
  children: ReactNode
  isExpanded?: boolean
  defaultExpanded?: boolean
  onToggle?: (isExpanded: boolean) => void
}

export const Disclosure = ({
  label,
  children,
  isExpanded,
  defaultExpanded = false,
  onToggle,
}: DisclosureProps) => {
  const triggerId = useId()
  const panelId = useId()
  const { prefersReducedMotion } = useReducedMotion()
  const [isInternalExpanded, setIsInternalExpanded] = useState(defaultExpanded)
  const isOpen = isExpanded ?? isInternalExpanded
  const [hasFinishedClosing, setHasFinishedClosing] = useState(!isOpen)

  if (isOpen && hasFinishedClosing) {
    setHasFinishedClosing(false)
  }

  const handleTriggerClick = () => {
    const nextIsExpanded = !isOpen
    if (isExpanded === undefined) {
      setIsInternalExpanded(nextIsExpanded)
    }
    onToggle?.(nextIsExpanded)
  }

  const handleAnimationComplete = (definition: unknown) => {
    if (definition === 'closed') {
      setHasFinishedClosing(true)
    }
  }

  const panelMotion = prefersReducedMotion ? reducedPanelVariants : panelVariants
  const itemMotion = prefersReducedMotion ? reducedItemVariants : itemVariants

  return (
    <div className={styles.disclosure}>
      <button
        type="button"
        id={triggerId}
        className={styles.trigger}
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={handleTriggerClick}
      >
        <span>{label}</span>
        <span className={styles.indicator} aria-hidden="true">
          {isOpen ? '−' : '+'}
        </span>
      </button>
      <motion.div
        id={panelId}
        role="region"
        aria-labelledby={triggerId}
        className={styles.panel}
        hidden={!isOpen && hasFinishedClosing}
        variants={panelMotion}
        initial={false}
        animate={isOpen ? 'open' : 'closed'}
        onAnimationComplete={handleAnimationComplete}
      >
        <div className={styles.content}>
          {Children.map(children, (child) => (
            <motion.div variants={itemMotion}>{child}</motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
