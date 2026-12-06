'use client'

import { useRef, type ReactNode } from 'react'

import styles from './DrawOnSvg.module.css'

import { useDrawOn } from '@/hooks/useDrawOn'

interface DrawOnSvgProps {
  children: ReactNode
  viewBox: string
  isFaint?: boolean
  className?: string
}

export const DrawOnSvg = ({
  children,
  viewBox,
  isFaint = false,
  className,
}: DrawOnSvgProps) => {
  const svgRef = useRef<SVGSVGElement>(null)

  useDrawOn(svgRef)

  const classNames = [styles.svg, isFaint ? styles.faint : '', className ?? '']
    .filter(Boolean)
    .join(' ')

  return (
    <svg
      ref={svgRef}
      className={classNames}
      viewBox={viewBox}
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  )
}
