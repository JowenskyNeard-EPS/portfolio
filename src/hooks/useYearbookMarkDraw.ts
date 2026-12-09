'use client'

import { useLayoutEffect, useRef, useState } from 'react'

import { LINE_OFFSET_MS, WRITE_MS } from '@/lib/yearbookMarkTiming'

export type YearbookMarkState = 'complete' | 'blank' | 'draw'

interface YearbookMarkWrite {
  isComplete: boolean
  isWriting: boolean
}

export const useYearbookMarkDraw = (
  markState: YearbookMarkState,
  lineCount: number,
): YearbookMarkWrite => {
  const [isComplete, setIsComplete] = useState(markState === 'complete')
  const [isWriting, setIsWriting] = useState(false)
  const lineCountRef = useRef(lineCount)
  lineCountRef.current = lineCount

  useLayoutEffect(() => {
    setIsWriting(false)
    if (markState !== 'draw') {
      setIsComplete(markState === 'complete')
      return undefined
    }

    setIsComplete(false)
    let innerFrame = 0
    let doneTimer = 0
    const outerFrame = window.requestAnimationFrame(() => {
      innerFrame = window.requestAnimationFrame(() => {
        setIsWriting(true)
        const totalMs = WRITE_MS + (lineCountRef.current - 1) * LINE_OFFSET_MS
        doneTimer = window.setTimeout(() => setIsComplete(true), totalMs + 40)
      })
    })

    return () => {
      window.cancelAnimationFrame(outerFrame)
      window.cancelAnimationFrame(innerFrame)
      window.clearTimeout(doneTimer)
    }
  }, [markState])

  return { isComplete, isWriting }
}
