import { BufferGeometry, Float32BufferAttribute } from 'three'

import {
  RIPPLE_SEED_OFFSET,
  createSceneRng,
} from '@/components/sections/hero/scene/rng'
import {
  TAU,
  WATER_Y,
  getDepthAlpha,
  lerp,
} from '@/components/sections/hero/scene/sceneConstants'
import { getWaterHalfWidth } from '@/components/sections/hero/scene/terrainGeometry'

export const RIPPLE_MAX_RADIUS = 1.6
export const RIPPLE_MAX_SCALE = 1.3

const RING_COUNT = 6
const SEGMENTS_PER_RING = 48
const NEAREST_RING_Z = -1.5
const FARTHEST_RING_Z = -11
const MIN_SCALE = 0.7
const PHASE_JITTER = 0.5
const SURFACE_LIFT = 0.01

export const createRippleGeometry = (): BufferGeometry => {
  const rng = createSceneRng(RIPPLE_SEED_OFFSET)
  const positions: number[] = []
  const centers: number[] = []
  const rings: number[] = []
  const depthAlphas: number[] = []
  const indices: number[] = []

  for (let ringIndex = 0; ringIndex < RING_COUNT; ringIndex += 1) {
    const z = lerp(FARTHEST_RING_Z, NEAREST_RING_Z, rng())
    const reach = getWaterHalfWidth(z) - RIPPLE_MAX_RADIUS * RIPPLE_MAX_SCALE
    const x = lerp(-reach, reach, rng())
    const phase = (ringIndex + rng() * PHASE_JITTER) / RING_COUNT
    const scale = lerp(MIN_SCALE, RIPPLE_MAX_SCALE, rng())
    const depthAlpha = getDepthAlpha(z)
    const firstIndex = positions.length / 3

    for (let segmentIndex = 0; segmentIndex < SEGMENTS_PER_RING; segmentIndex += 1) {
      const angle = (segmentIndex / SEGMENTS_PER_RING) * TAU
      const nextIndex = (segmentIndex + 1) % SEGMENTS_PER_RING

      positions.push(Math.cos(angle), 0, Math.sin(angle))
      centers.push(x, WATER_Y + SURFACE_LIFT, z)
      rings.push(phase, scale)
      depthAlphas.push(depthAlpha)
      indices.push(firstIndex + segmentIndex, firstIndex + nextIndex)
    }
  }

  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3))
  geometry.setAttribute('aCenter', new Float32BufferAttribute(centers, 3))
  geometry.setAttribute('aRing', new Float32BufferAttribute(rings, 2))
  geometry.setAttribute('aDepthAlpha', new Float32BufferAttribute(depthAlphas, 1))
  geometry.setIndex(indices)
  return geometry
}
