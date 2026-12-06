import 'server-only'

import type { CSSProperties, ReactNode } from 'react'

import styles from './HorizonDivider.module.css'

import { DrawOnSvg } from '@/components/ui/DrawOnSvg'
import { createDividerPaths } from '@/lib/motifs/dividerPaths'
import type { DividerKind, DividerPath, DividerSvg } from '@/types/motif'

interface HorizonDividerProps {
  kind: DividerKind
  variant?: number
  children?: ReactNode
}

const getDrawStyle = ({
  drawStart,
  drawSpan,
}: DividerPath): CSSProperties | undefined => {
  const style: Record<string, number> = {}

  if (drawStart !== 0) {
    style['--draw-start'] = drawStart
  }

  if (drawSpan !== 1) {
    style['--draw-span'] = drawSpan
  }

  return Object.keys(style).length > 0 ? (style as CSSProperties) : undefined
}

const renderPaths = (paths: DividerPath[]): ReactNode => {
  return paths.map((path) => (
    <path
      key={path.d}
      d={path.d}
      pathLength="1"
      style={getDrawStyle(path)}
    />
  ))
}

const renderSvg = (svg: DividerSvg, preserveAspectRatio?: string): ReactNode => {
  return (
    <DrawOnSvg viewBox={svg.viewBox} preserveAspectRatio={preserveAspectRatio}>
      {renderPaths(svg.paths)}
    </DrawOnSvg>
  )
}

export const HorizonDivider = ({
  kind,
  variant = 0,
  children,
}: HorizonDividerProps) => {
  const { line, ripples } = createDividerPaths(kind, variant)

  return (
    <div className={styles.divider} aria-hidden="true">
      <div className={styles.box}>
        {renderSvg(line, 'none')}
        {ripples ? (
          <div className={styles.ripples}>{renderSvg(ripples)}</div>
        ) : null}
      </div>
      {children}
    </div>
  )
}
