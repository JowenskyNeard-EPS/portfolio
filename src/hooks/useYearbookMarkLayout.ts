'use client'

import { useLayoutEffect, useState, type RefObject } from 'react'

import { layoutMarkLines, type MarkLayout } from '@/lib/yearbookMarkLayout'
import { SANS_CAP_TOP } from '@/lib/yearbookTypeMetrics'

/** Horizontal room kept free on each side of the name, in px. */
export const MARK_INSET = 4
const HEIGHT_FILL = 0.9
const FALLBACK_BODY_SIZE = 16
const FALLBACK_SIZE = { width: 320, height: 160 }

interface YearbookMarkBox extends MarkLayout {
  width: number
  height: number
  /** Cap top of the first line, in px below the stage top. */
  capTop: number
}

const readFontFamily = (element: HTMLElement): string =>
  getComputedStyle(element).getPropertyValue('--font-display').trim() ||
  'serif'

const readCapTop = (element: HTMLElement): number =>
  parseFloat(getComputedStyle(element).fontSize) * SANS_CAP_TOP

const widestLine = (svg: SVGSVGElement | null): number => {
  if (!svg) {
    return 0
  }
  return Array.from(svg.children).reduce(
    (widest, node) =>
      node instanceof SVGTextElement
        ? Math.max(widest, node.getComputedTextLength())
        : widest,
    0,
  )
}

export const useYearbookMarkLayout = (
  stageRef: RefObject<HTMLDivElement | null>,
  svgRef: RefObject<SVGSVGElement | null>,
  text: string,
): YearbookMarkBox => {
  const [box, setBox] = useState<YearbookMarkBox>({
    lines: [text],
    fontSize: 32,
    capTop: FALLBACK_BODY_SIZE * SANS_CAP_TOP,
    ...FALLBACK_SIZE,
  })

  useLayoutEffect(() => {
    const stage = stageRef.current
    if (!stage) {
      return undefined
    }
    let isActive = true
    const updateLayout = () => {
      const width = stage.clientWidth
      const height = stage.clientHeight
      if (width <= 0 || height <= 0) {
        return
      }
      const capTop = readCapTop(stage)
      const layout = layoutMarkLines(
        text,
        width - MARK_INSET * 2,
        (height - capTop) * HEIGHT_FILL,
        readFontFamily(stage),
      )
      setBox({ ...layout, width, height, capTop })
    }
    updateLayout()
    document.fonts.ready.then(() => {
      if (isActive) {
        updateLayout()
      }
    })
    const observer = new ResizeObserver(updateLayout)
    observer.observe(stage)
    return () => {
      isActive = false
      observer.disconnect()
    }
  }, [stageRef, text])

  useLayoutEffect(() => {
    const maxWidth = box.width - MARK_INSET * 2
    const widest = widestLine(svgRef.current)
    if (widest <= maxWidth + 0.5) {
      return
    }
    const fontSize = Math.floor((box.fontSize * maxWidth) / widest)
    setBox((current) => ({ ...current, fontSize }))
  }, [box, svgRef])

  return box
}
