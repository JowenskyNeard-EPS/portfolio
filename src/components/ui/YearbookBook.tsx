'use client'

import { motion } from 'framer-motion'

import {
  YearbookSpreadView,
  type YearbookSpreadLayer,
} from '@/components/ui/YearbookSpreadView'
import { YearbookTurnLeaf } from '@/components/ui/YearbookTurnLeaf'
import {
  reducedInVariants,
  reducedOutVariants,
} from '@/components/ui/yearbookMotion'
import type { YearbookTurnState } from '@/hooks/useYearbookTurn'
import type { YearbookSpread } from '@/types/yearbook'

import styles from './Yearbook.module.css'

interface YearbookBookNavigation {
  activeIndex: number
  announcedIndex: number
  turn: YearbookTurnState | null
}

interface YearbookBookProps {
  spreads: YearbookSpread[]
  navigation: YearbookBookNavigation
  prefersReducedMotion: boolean
  onCompleteTurn: (toIndex?: number) => void
  onEdgeNavigate: (delta: -1 | 1) => void
}

const resolveLayer = (
  index: number,
  activeIndex: number,
  turn: YearbookTurnState | null,
  prefersReducedMotion: boolean,
): YearbookSpreadLayer => {
  if (turn && !prefersReducedMotion) {
    if (index === turn.fromIndex) {
      return 'turn-from'
    }
    if (index === turn.toIndex) {
      return 'turn-to'
    }
  }
  return index === activeIndex ? 'active' : 'inert'
}

export const YearbookBook = ({
  spreads,
  navigation,
  prefersReducedMotion,
  onCompleteTurn,
  onEdgeNavigate,
}: YearbookBookProps) => {
  const { activeIndex, announcedIndex, turn } = navigation
  const total = spreads.length
  const fromSpread = turn ? spreads[turn.fromIndex] : undefined
  const toSpread = turn ? spreads[turn.toIndex] : undefined
  const useFlip = !prefersReducedMotion && turn && fromSpread && toSpread

  return (
    <div className={styles.book}>
      {spreads.map((spread, index) => {
        if (
          prefersReducedMotion &&
          turn &&
          (index === turn.fromIndex || index === turn.toIndex)
        ) {
          const isOutgoing = index === turn.fromIndex
          return (
            <motion.div
              key={spread.id}
              className={styles.reducedLayer}
              variants={isOutgoing ? reducedOutVariants : reducedInVariants}
              initial={isOutgoing ? 'visible' : 'hidden'}
              animate={isOutgoing ? 'hidden' : 'visible'}
              onAnimationComplete={
                isOutgoing ? undefined : () => onCompleteTurn(turn.toIndex)
              }
            >
              <YearbookSpreadView
                spread={spread}
                index={index}
                total={total}
                isBookMode
                layer={isOutgoing ? 'turn-from' : 'turn-to'}
              />
            </motion.div>
          )
        }

        return (
          <YearbookSpreadView
            key={spread.id}
            spread={spread}
            index={index}
            total={total}
            isBookMode
            layer={resolveLayer(index, activeIndex, turn, prefersReducedMotion)}
          />
        )
      })}
      {useFlip && fromSpread && toSpread && turn ? (
        <YearbookTurnLeaf
          key={`${turn.fromIndex}-${turn.toIndex}-${turn.direction}`}
          turn={turn}
          fromSpread={fromSpread}
          toSpread={toSpread}
          total={total}
          onComplete={onCompleteTurn}
        />
      ) : null}
      <div
        className={styles.edgePrevious}
        aria-hidden="true"
        onClick={
          announcedIndex <= 0 ? undefined : () => onEdgeNavigate(-1)
        }
      />
      <div
        className={styles.edgeNext}
        aria-hidden="true"
        onClick={
          announcedIndex >= total - 1 ? undefined : () => onEdgeNavigate(1)
        }
      />
    </div>
  )
}
