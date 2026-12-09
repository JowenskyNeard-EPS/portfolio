'use client'

import type { RefObject } from 'react'

import { useSkillsGraphSimulation } from '@/hooks/useSkillsGraphSimulation'
import type { SkillsGraphLayout } from '@/types/skillsGraph'

import styles from './SkillsGraph.module.css'

interface SkillsGraphLiveProps {
  containerRef: RefObject<HTMLDivElement | null>
  layout: SkillsGraphLayout
}

/** Renders nothing: drives the server-rendered SVG inside the container. */
export const SkillsGraphLive = ({ containerRef, layout }: SkillsGraphLiveProps) => {
  useSkillsGraphSimulation(containerRef, layout, styles.dimmed)
  return null
}
