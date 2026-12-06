import type { BufferGeometry } from 'three'

import { TERRAIN_DRAW_WINDOW } from '@/components/sections/hero/scene/drawOnTimeline'
import { LineBuffer } from '@/components/sections/hero/scene/lineBuffer'
import {
  TERRAIN_SEED_OFFSET,
  createSceneRng,
} from '@/components/sections/hero/scene/rng'
import {
  TAU,
  getCameraDistance,
  getDepthAlpha,
  lerp,
  smoothstep,
} from '@/components/sections/hero/scene/sceneConstants'

export type TerrainHeightSampler = (x: number, z: number) => number

const ROW_COUNT = 40
const SEGMENTS_PER_ROW = 104
const NEAREST_ROW_Z = 8
const FARTHEST_ROW_Z = -46
const ROW_SPREAD_CURVE = 1.25
const ROW_HALF_WIDTH_RATIO = 0.9
export const WATER_HALF_WIDTH_RATIO = 0.24
export const BANK_SPAN_RATIO = 0.3
const BANK_HEIGHT = 2.3
const GAP_PROBABILITY = 0.1

export const getWaterHalfWidth = (z: number): number => {
  return WATER_HALF_WIDTH_RATIO * getCameraDistance(z)
}

export const createTerrainHeightSampler = (): TerrainHeightSampler => {
  const rng = createSceneRng(TERRAIN_SEED_OFFSET)
  const swellPhase = rng() * TAU
  const ripplePhase = rng() * TAU
  const crossPhase = rng() * TAU

  return (x, z) => {
    const distance = getCameraDistance(z)
    const waterHalfWidth = WATER_HALF_WIDTH_RATIO * distance
    const bankSpan = BANK_SPAN_RATIO * distance
    const bankAmount = smoothstep((Math.abs(x) - waterHalfWidth) / bankSpan)
    const roll =
      0.62 +
      0.2 * Math.sin(x * 0.34 + z * 0.17 + swellPhase) +
      0.12 * Math.sin(x * 0.91 - z * 0.29 + ripplePhase) +
      0.06 * Math.sin(z * 0.8 + crossPhase)

    return bankAmount * BANK_HEIGHT * roll
  }
}

const getRowZ = (rowIndex: number): number => {
  const amount = rowIndex / (ROW_COUNT - 1)
  const farAmount = 1 - Math.pow(1 - amount, ROW_SPREAD_CURVE)
  return lerp(NEAREST_ROW_Z, FARTHEST_ROW_Z, farAmount)
}

const getReveal = (drawOrder: number, pointIndex: number): number => {
  const progress = (drawOrder + pointIndex / SEGMENTS_PER_ROW) / ROW_COUNT
  return lerp(TERRAIN_DRAW_WINDOW.start, TERRAIN_DRAW_WINDOW.end, progress)
}

export const createTerrainGeometry = (
  sampleHeight: TerrainHeightSampler,
): BufferGeometry => {
  const rng = createSceneRng(TERRAIN_SEED_OFFSET)
  const buffer = new LineBuffer()

  for (let rowIndex = 0; rowIndex < ROW_COUNT; rowIndex += 1) {
    const z = getRowZ(rowIndex)
    const alpha = getDepthAlpha(z)
    const halfWidth = ROW_HALF_WIDTH_RATIO * getCameraDistance(z)
    const drawOrder = ROW_COUNT - 1 - rowIndex
    let previousIndex = -1

    for (let pointIndex = 0; pointIndex <= SEGMENTS_PER_ROW; pointIndex += 1) {
      const x = lerp(-halfWidth, halfWidth, pointIndex / SEGMENTS_PER_ROW)
      const reveal = getReveal(drawOrder, pointIndex)
      const vertexIndex = buffer.addVertex(
        x,
        sampleHeight(x, z),
        z,
        alpha,
        reveal,
      )

      if (previousIndex >= 0 && rng() > GAP_PROBABILITY) {
        buffer.addSegment(previousIndex, vertexIndex)
      }

      previousIndex = vertexIndex
    }
  }

  return buffer.toGeometry()
}
