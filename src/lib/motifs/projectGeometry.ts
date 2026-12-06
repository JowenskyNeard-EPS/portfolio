import 'server-only'

import type { BufferGeometry } from 'three'

import type { PathSegment, ProjectedBounds } from '@/types/motif'

const DEFAULT_MIN_ALPHA = 0

const getVertexAlpha = (geometry: BufferGeometry, vertexIndex: number): number => {
  if (!geometry.hasAttribute('color')) {
    return 1
  }

  return geometry.getAttribute('color').getW(vertexIndex)
}

export const collectProjectedSegments = (
  geometry: BufferGeometry,
  minAlpha: number,
): PathSegment[] => {
  const position = geometry.getAttribute('position')
  const index = geometry.getIndex()
  const indexCount = index ? index.count : position.count
  const segments: PathSegment[] = []

  for (let pairStart = 0; pairStart + 1 < indexCount; pairStart += 2) {
    const startVertex = index ? index.getX(pairStart) : pairStart
    const endVertex = index ? index.getX(pairStart + 1) : pairStart + 1
    const maxAlpha = Math.max(
      getVertexAlpha(geometry, startVertex),
      getVertexAlpha(geometry, endVertex),
    )
    const segment: PathSegment = [
      position.getX(startVertex),
      -position.getY(startVertex),
      position.getX(endVertex),
      -position.getY(endVertex),
    ]
    const hasFiniteCoordinates = segment.every(Number.isFinite)
    const isZeroLength = segment[0] === segment[2] && segment[1] === segment[3]

    if (maxAlpha < minAlpha || !hasFiniteCoordinates || isZeroLength) {
      continue
    }

    segments.push(segment)
  }

  return segments
}

export const getSegmentBounds = (segments: PathSegment[]): ProjectedBounds | null => {
  if (segments.length === 0) {
    return null
  }

  const bounds: ProjectedBounds = {
    minX: Infinity,
    minY: Infinity,
    maxX: -Infinity,
    maxY: -Infinity,
  }

  segments.forEach(([startX, startY, endX, endY]) => {
    bounds.minX = Math.min(bounds.minX, startX, endX)
    bounds.maxX = Math.max(bounds.maxX, startX, endX)
    bounds.minY = Math.min(bounds.minY, startY, endY)
    bounds.maxY = Math.max(bounds.maxY, startY, endY)
  })

  return bounds
}

export const getProjectedBounds = (
  geometry: BufferGeometry,
  minAlpha = DEFAULT_MIN_ALPHA,
): ProjectedBounds | null => {
  return getSegmentBounds(collectProjectedSegments(geometry, minAlpha))
}

export const mergeBounds = (
  boundsList: Array<ProjectedBounds | null>,
): ProjectedBounds | null => {
  const presentBounds = boundsList.filter(
    (bounds): bounds is ProjectedBounds => bounds !== null,
  )

  if (presentBounds.length === 0) {
    return null
  }

  return {
    minX: Math.min(...presentBounds.map((bounds) => bounds.minX)),
    minY: Math.min(...presentBounds.map((bounds) => bounds.minY)),
    maxX: Math.max(...presentBounds.map((bounds) => bounds.maxX)),
    maxY: Math.max(...presentBounds.map((bounds) => bounds.maxY)),
  }
}
