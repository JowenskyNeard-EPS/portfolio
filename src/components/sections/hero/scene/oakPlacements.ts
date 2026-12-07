import type { BufferGeometry } from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

import { createOak } from '@/components/sections/hero/scene/oakGeometry'
import type { TerrainHeightSampler } from '@/components/sections/hero/scene/terrainGeometry'
import type { OakModel, OakPlacement, OakScene } from '@/types/scene'

const OAK_PLACEMENTS: OakPlacement[] = [
  {
    id: 'foreground-left',
    x: -5.2,
    z: 3.5,
    scale: 0.95,
    reachDirection: 1,
    seedOffset: 1,
    mossStrandCount: 150,
    detail: 1,
  },
  {
    id: 'mid-right',
    x: 9.4,
    z: -8,
    scale: 0.7,
    reachDirection: -1,
    seedOffset: 2,
    mossStrandCount: 100,
    detail: 0.85,
  },
  {
    id: 'far-left',
    x: -15,
    z: -32,
    scale: 0.42,
    reachDirection: 1,
    seedOffset: 3,
    mossStrandCount: 50,
    detail: 0.6,
  },
]

const mergeOakGeometries = (oaks: OakModel[]): BufferGeometry => {
  // Transparent lines blend back to front, so merge the farthest oak first.
  const geometries = oaks.map((oak) => oak.geometry).reverse()
  const mergedGeometry = mergeGeometries(geometries)

  geometries.forEach((geometry) => {
    geometry.dispose()
  })

  if (!mergedGeometry) {
    throw new Error('Oak geometries could not be merged')
  }

  return mergedGeometry
}

// Below the full-framing aspect, oaks shrink toward the center with the view,
// so each keeps its on-screen position instead of leaving the frame.
const frameOakPlacement = (
  placement: OakPlacement,
  framingScale: number,
): OakPlacement => {
  if (framingScale >= 1) {
    return placement
  }

  return {
    ...placement,
    x: placement.x * framingScale,
    scale: placement.scale * framingScale,
  }
}

export const createOakScene = (
  sampleHeight: TerrainHeightSampler,
  framingScale: number,
): OakScene => {
  const oaks = OAK_PLACEMENTS.map((placement) =>
    createOak(frameOakPlacement(placement, framingScale), sampleHeight),
  )

  return {
    geometry: mergeOakGeometries(oaks),
    anchors: oaks.flatMap((oak) => oak.anchors),
  }
}
