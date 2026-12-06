import { BufferGeometry, Float32BufferAttribute } from 'three'

import {
  LANTERN_SEED_OFFSET,
  createSceneRng,
} from '@/components/sections/hero/scene/rng'
import { TAU, lerp } from '@/components/sections/hero/scene/sceneConstants'

const DASH_COUNT = 14
const DASH_STEP = 0.07
const FIRST_DASH_DROP = 0.04
const DASH_HALF_LENGTH = 0.22
const DASH_TAPER = 0.55

export const createStreakGeometry = (): BufferGeometry => {
  const rng = createSceneRng(LANTERN_SEED_OFFSET)
  const positions: number[] = []
  const phases: number[] = []
  const depths: number[] = []
  const indices: number[] = []

  for (let dashIndex = 0; dashIndex < DASH_COUNT; dashIndex += 1) {
    const depth = dashIndex / (DASH_COUNT - 1)
    const y = -(FIRST_DASH_DROP + dashIndex * DASH_STEP)
    const halfLength = DASH_HALF_LENGTH * lerp(1, 1 - DASH_TAPER, depth)
    const phase = rng() * TAU
    const firstIndex = positions.length / 3

    positions.push(-halfLength, y, 0, halfLength, y, 0)
    phases.push(phase, phase)
    depths.push(depth, depth)
    indices.push(firstIndex, firstIndex + 1)
  }

  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3))
  geometry.setAttribute('aPhase', new Float32BufferAttribute(phases, 1))
  geometry.setAttribute('aDepth', new Float32BufferAttribute(depths, 1))
  geometry.setIndex(indices)
  return geometry
}
