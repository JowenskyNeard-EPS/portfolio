import 'server-only'

import type { BufferGeometry } from 'three'

import {
  collectProjectedSegments,
  getSegmentBounds,
} from '@/lib/motifs/projectGeometry'
import { formatPathNumber, segmentsToPathData } from '@/lib/motifs/segmentsToPathData'
import type { PathSegment, ProjectedBounds } from '@/types/motif'

export interface GeometryToPathDataOptions {
  width?: number
  minAlpha?: number
  precision?: number
  sharedBounds?: ProjectedBounds | null
}

export interface GeometryPathData {
  d: string
  bounds: ProjectedBounds | null
  width: number
  height: number
}

const DEFAULT_WIDTH = 600
const DEFAULT_MIN_ALPHA = 0
const DEFAULT_PRECISION = 1

export const geometryToPathData = (
  geometry: BufferGeometry,
  options: GeometryToPathDataOptions = {},
): GeometryPathData => {
  const {
    width = DEFAULT_WIDTH,
    minAlpha = DEFAULT_MIN_ALPHA,
    precision = DEFAULT_PRECISION,
    sharedBounds = null,
  } = options
  const segments = collectProjectedSegments(geometry, minAlpha)
  const bounds = sharedBounds ?? getSegmentBounds(segments)

  if (!bounds) {
    return { d: '', bounds: null, width, height: 0 }
  }

  const span = bounds.maxX - bounds.minX
  const scale = span > 0 ? width / span : 1
  const normalizedSegments = segments.map(
    ([startX, startY, endX, endY]): PathSegment => [
      (startX - bounds.minX) * scale,
      (startY - bounds.minY) * scale,
      (endX - bounds.minX) * scale,
      (endY - bounds.minY) * scale,
    ],
  )
  const height = Number(formatPathNumber((bounds.maxY - bounds.minY) * scale, precision))

  return {
    d: segmentsToPathData(normalizedSegments, precision),
    bounds,
    width,
    height,
  }
}
