import { BufferGeometry, Float32BufferAttribute } from 'three'

import {
  MOSS_ANCHOR_DELAY,
  MOSS_GROW_DURATION,
} from '@/components/sections/hero/scene/drawOnTimeline'
import {
  MOSS_SEED_OFFSET,
  createSceneRng,
} from '@/components/sections/hero/scene/rng'
import {
  TAU,
  getDepthAlpha,
} from '@/components/sections/hero/scene/sceneConstants'
import type { MossAnchor } from '@/types/scene'

const MIN_POINTS_PER_STRAND = 6
const EXTRA_POINT_VARIANTS = 3
const BEND_RATIO = 0.35
const DEPTH_DRIFT_RATIO = 0.12
const POINT_JITTER_RATIO = 0.03

export const createMossGeometry = (anchors: MossAnchor[]): BufferGeometry => {
  const rng = createSceneRng(MOSS_SEED_OFFSET)
  const positions: number[] = []
  const phases: number[] = []
  const hangs: number[] = []
  const tips: number[] = []
  const depthAlphas: number[] = []
  const reveals: number[] = []
  const indices: number[] = []

  anchors.forEach((anchor) => {
    const pointCount =
      MIN_POINTS_PER_STRAND + Math.floor(rng() * EXTRA_POINT_VARIANTS)
    const firstIndex = positions.length / 3
    const phase = rng() * TAU
    const bend = (rng() - 0.5) * anchor.hang * BEND_RATIO
    const depthDrift = (rng() - 0.5) * anchor.hang * DEPTH_DRIFT_RATIO
    const depthAlpha = getDepthAlpha(anchor.z)
    const growStart = anchor.reveal + MOSS_ANCHOR_DELAY

    for (let pointIndex = 0; pointIndex < pointCount; pointIndex += 1) {
      const tip = pointIndex / (pointCount - 1)
      const hang = anchor.hang * tip
      const jitter = pointIndex === 0 ? 0 : (rng() - 0.5) * anchor.hang * POINT_JITTER_RATIO

      positions.push(
        anchor.x + bend * tip * tip + jitter,
        anchor.y - hang,
        anchor.z + depthDrift * tip,
      )
      phases.push(phase)
      hangs.push(hang)
      tips.push(tip)
      depthAlphas.push(depthAlpha)
      reveals.push(growStart + MOSS_GROW_DURATION * tip)

      if (pointIndex > 0) {
        indices.push(firstIndex + pointIndex - 1, firstIndex + pointIndex)
      }
    }
  })

  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3))
  geometry.setAttribute('aPhase', new Float32BufferAttribute(phases, 1))
  geometry.setAttribute('aHang', new Float32BufferAttribute(hangs, 1))
  geometry.setAttribute('aTip', new Float32BufferAttribute(tips, 1))
  geometry.setAttribute('aDepthAlpha', new Float32BufferAttribute(depthAlphas, 1))
  geometry.setAttribute('aReveal', new Float32BufferAttribute(reveals, 1))
  geometry.setIndex(indices)
  return geometry
}
