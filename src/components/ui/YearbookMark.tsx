'use client'

import { useRef, type CSSProperties } from 'react'

import { useReducedMotion } from '@/hooks/useReducedMotion'
import {
  useYearbookMarkDraw,
  type YearbookMarkState,
} from '@/hooks/useYearbookMarkDraw'
import { MARK_INSET, useYearbookMarkLayout } from '@/hooks/useYearbookMarkLayout'
import { MARK_LINE_GAP, moonTerminatorPath } from '@/lib/yearbookMarkLayout'
import { LINE_OFFSET_MS, WRITE_MS } from '@/lib/yearbookMarkTiming'
import type { YearbookMark as YearbookMarkData } from '@/types/yearbook'

import styles from './YearbookMark.module.css'

export type { YearbookMarkState }

/** Baseline sits this far below the top of a line box, as a share of font size. */
const ASCENT = 0.82
const WRITE_TIMING = {
  '--write-ms': `${WRITE_MS}ms`,
  '--line-offset-ms': `${LINE_OFFSET_MS}ms`,
} as CSSProperties

interface YearbookMarkProps {
  mark: YearbookMarkData
  chapterNumber: string
  markState: YearbookMarkState
}

export const YearbookMark = ({
  mark,
  chapterNumber,
  markState,
}: YearbookMarkProps) => {
  const stageRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const { prefersReducedMotion } = useReducedMotion()
  const resolvedState: YearbookMarkState = prefersReducedMotion
    ? 'complete'
    : markState
  const box = useYearbookMarkLayout(stageRef, svgRef, mark.text)
  const { isComplete, isWriting } = useYearbookMarkDraw(
    resolvedState,
    box.lines.length,
  )
  const lineHeight = box.fontSize * MARK_LINE_GAP
  const blockTop = (box.height - lineHeight * box.lines.length) / 2

  return (
    <div
      className={styles.mark}
      aria-hidden="true"
      style={WRITE_TIMING}
      data-complete={isComplete ? 'true' : 'false'}
      data-mark-state={resolvedState}
      data-writing={isWriting ? 'true' : 'false'}
    >
      <div className={styles.header}>
        <svg className={styles.moon} viewBox="0 0 14 14" aria-hidden="true">
          <circle cx="7" cy="7" r="5.5" />
          <path d={moonTerminatorPath(7, 7, 5.5, mark.moonPhase ?? 0.5)} />
        </svg>
        <span className={styles.chapterNumber}>{chapterNumber}</span>
      </div>
      <div ref={stageRef} className={styles.stage}>
        <svg
          ref={svgRef}
          className={styles.svg}
          viewBox={`0 0 ${box.width} ${box.height}`}
          role="presentation"
        >
          {box.lines.map((line, index) => (
            <text
              key={`${line}-${index}`}
              className={styles.line}
              data-mark-line=""
              x={MARK_INSET}
              y={blockTop + index * lineHeight + box.fontSize * ASCENT}
              fontSize={box.fontSize}
              fontFamily="var(--font-display)"
              fontWeight={500}
              style={{ '--line-index': index } as CSSProperties}
            >
              {line}
            </text>
          ))}
        </svg>
      </div>
    </div>
  )
}
