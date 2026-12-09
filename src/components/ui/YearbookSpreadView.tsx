'use client'

import { useId, useLayoutEffect, useRef } from 'react'

import { YearbookPageLeft } from '@/components/ui/YearbookPageLeft'
import { YearbookPageRight } from '@/components/ui/YearbookPageRight'
import type { YearbookMarkState } from '@/hooks/useYearbookMarkDraw'
import type { YearbookSpread } from '@/types/yearbook'

import styles from './Yearbook.module.css'

export type YearbookSpreadLayer =
  | 'stack'
  | 'active'
  | 'inert'
  | 'turn-from'
  | 'turn-to'

const formatPageNumber = (value: number): string =>
  String(value).padStart(2, '0')

const markStateForLayer = (layer: YearbookSpreadLayer): YearbookMarkState => {
  if (layer === 'active') {
    return 'draw'
  }
  if (layer === 'turn-to') {
    return 'blank'
  }
  return 'complete'
}

interface YearbookSpreadViewProps {
  spread: YearbookSpread
  index: number
  total: number
  isBookMode: boolean
  layer: YearbookSpreadLayer
}

export const YearbookSpreadView = ({
  spread,
  index,
  total,
  isBookMode,
  layer,
}: YearbookSpreadViewProps) => {
  const titleId = useId()
  const articleRef = useRef<HTMLElement>(null)
  const isActive = layer === 'active' || layer === 'turn-from'
  const isInert = isBookMode && layer !== 'active'
  const spreadNumber = formatPageNumber(index + 1)
  const pageCounter = `${spreadNumber} / ${formatPageNumber(total)}`

  useLayoutEffect(() => {
    const article = articleRef.current
    if (!article) {
      return
    }
    article.inert = isInert
  }, [isInert])

  return (
    <article
      ref={articleRef}
      className={styles.spread}
      aria-labelledby={titleId}
      data-active={isActive || layer === 'stack' ? 'true' : 'false'}
      data-layer={layer}
      data-spread-id={spread.id}
    >
      <YearbookPageLeft
        spread={spread}
        index={index}
        markState={markStateForLayer(layer)}
      />
      <div className={styles.spine} aria-hidden="true" />
      <YearbookPageRight
        spread={spread}
        pageCounter={pageCounter}
        titleId={titleId}
      />
    </article>
  )
}
