'use client'

import { useEffect, useLayoutEffect, useRef } from 'react'

import {
  animate,
  motion,
  useMotionValue,
  useTransform,
} from 'framer-motion'

import { YearbookPageLeft } from '@/components/ui/YearbookPageLeft'
import { YearbookPageRight } from '@/components/ui/YearbookPageRight'
import {
  YEARBOOK_TURN_SECONDS,
  turnTransition,
} from '@/components/ui/yearbookMotion'
import type { YearbookTurnState } from '@/hooks/useYearbookTurn'
import type { YearbookSpread } from '@/types/yearbook'

import styles from './Yearbook.module.css'

const formatPageNumber = (value: number): string =>
  String(value).padStart(2, '0')

interface YearbookTurnLeafProps {
  turn: YearbookTurnState
  fromSpread: YearbookSpread
  toSpread: YearbookSpread
  total: number
  onComplete: (toIndex: number) => void
}

export const YearbookTurnLeaf = ({
  turn,
  fromSpread,
  toSpread,
  total,
  onComplete,
}: YearbookTurnLeafProps) => {
  const rootRef = useRef<HTMLDivElement>(null)
  const isForward = turn.direction === 'forward'
  const frontSpread = isForward ? fromSpread : toSpread
  const backSpread = isForward ? toSpread : fromSpread
  const frontIndex = isForward ? turn.fromIndex : turn.toIndex
  const backIndex = isForward ? turn.toIndex : turn.fromIndex
  const rotateY = useMotionValue(isForward ? 0 : -180)
  const shadeFrontOpacity = useTransform(
    rotateY,
    [0, -90, -90.01, -180],
    [0, 0.28, 0, 0],
  )
  const shadeBackOpacity = useTransform(
    rotateY,
    [0, -89.9, -90, -180],
    [0, 0, 0.35, 0],
  )
  const castShadowOpacity = useTransform(rotateY, [0, -90, -180], [0, 1, 0])

  useLayoutEffect(() => {
    const root = rootRef.current
    if (root) {
      root.inert = true
    }
  }, [])

  useEffect(() => {
    const controls = animate(rotateY, isForward ? -180 : 0, {
      duration: YEARBOOK_TURN_SECONDS,
      ease: turnTransition.ease,
      onComplete: () => onComplete(turn.toIndex),
    })
    return () => controls.stop()
  }, [isForward, onComplete, rotateY, turn.toIndex])

  return (
    <motion.div
      ref={rootRef}
      className={styles.leaf}
      aria-hidden="true"
      data-yearbook-leaf="true"
      style={{ rotateY }}
    >
      <div className={styles.leafFaceFront}>
        <YearbookPageRight
          spread={frontSpread}
          pageCounter={`${formatPageNumber(frontIndex + 1)} / ${formatPageNumber(total)}`}
        />
        <motion.div
          className={styles.leafShadeFront}
          style={{ opacity: shadeFrontOpacity }}
        />
      </div>
      <div className={styles.leafFaceBack}>
        <YearbookPageLeft
          spread={backSpread}
          index={backIndex}
          markState={isForward ? 'blank' : 'complete'}
        />
        <motion.div
          className={styles.leafShadeBack}
          style={{ opacity: shadeBackOpacity }}
        />
      </div>
      <motion.div
        className={styles.leafCastShadow}
        style={{ opacity: castShadowOpacity }}
      />
    </motion.div>
  )
}
