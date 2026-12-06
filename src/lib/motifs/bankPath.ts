import 'server-only'

import { createTerrainHeightSampler } from '@/components/sections/hero/scene/terrainGeometry'
import { TERRAIN_SEED_OFFSET, createSceneRng } from '@/components/sections/hero/scene/rng'
import { getCameraDistance, lerp } from '@/components/sections/hero/scene/sceneConstants'
import { formatPathNumber, segmentsToPathData } from '@/lib/motifs/segmentsToPathData'
import type { MotifPath, PathSegment } from '@/types/motif'

const BANK_ROW_Z = -46
const BANK_HALF_WIDTH_RATIO = 0.9
const BANK_POINT_COUNT = 32
const BANK_GAP_PROBABILITY = 0.1
const MAX_BANK_AMPLITUDE = 8
const BANK_PRECISION = 1
const VARIANT_SHIFT = 7.3

export const createBankPath = (
  width: number,
  amplitude: number,
  variant = 0,
): MotifPath => {
  const sampleHeight = createTerrainHeightSampler()
  const rng = createSceneRng(TERRAIN_SEED_OFFSET + variant)
  const bankAmplitude = Math.min(amplitude, MAX_BANK_AMPLITUDE)
  const halfWidth = BANK_HALF_WIDTH_RATIO * getCameraDistance(BANK_ROW_Z)
  const heights = Array.from({ length: BANK_POINT_COUNT }, (_, pointIndex) => {
    const x =
      lerp(-halfWidth, halfWidth, pointIndex / (BANK_POINT_COUNT - 1)) +
      variant * VARIANT_SHIFT
    return sampleHeight(x, BANK_ROW_Z)
  })
  const maxHeight = Math.max(...heights)
  const heightScale = maxHeight > 0 ? bankAmplitude / maxHeight : 0
  const stepX = width / (BANK_POINT_COUNT - 1)
  const getY = (pointIndex: number): number => {
    return bankAmplitude - heights[pointIndex] * heightScale
  }
  const segments: PathSegment[] = []

  for (let pointIndex = 1; pointIndex < BANK_POINT_COUNT; pointIndex += 1) {
    if (rng() > BANK_GAP_PROBABILITY) {
      segments.push([
        (pointIndex - 1) * stepX,
        getY(pointIndex - 1),
        pointIndex * stepX,
        getY(pointIndex),
      ])
    }
  }

  const formattedHeight = formatPathNumber(bankAmplitude, BANK_PRECISION)

  return {
    viewBox: `0 0 ${width} ${formattedHeight}`,
    paths: [segmentsToPathData(segments, BANK_PRECISION)],
  }
}
