import 'server-only'

import {
  RIPPLE_MAX_RADIUS,
  RIPPLE_MAX_SCALE,
} from '@/components/sections/hero/scene/rippleGeometry'
import {
  RIPPLE_SEED_OFFSET,
  createSceneRng,
} from '@/components/sections/hero/scene/rng'
import {
  CAMERA_POSITION,
  getCameraDistance,
  lerp,
} from '@/components/sections/hero/scene/sceneConstants'
import { getWaterHalfWidth } from '@/components/sections/hero/scene/terrainGeometry'
import { formatPathNumber } from '@/lib/motifs/segmentsToPathData'
import type { MotifEllipse, MotifEllipses } from '@/types/motif'

const NEAREST_RING_Z = -1.5
const FARTHEST_RING_Z = -11
const MIN_SCALE = 0.7
const PRECISION = 1
const CAMERA_HEIGHT = CAMERA_POSITION[1]

export const createRippleEllipses = (
  count: number,
  width: number,
): MotifEllipses => {
  const rng = createSceneRng(RIPPLE_SEED_OFFSET)
  const projected: MotifEllipse[] = []

  for (let rippleIndex = 0; rippleIndex < count; rippleIndex += 1) {
    const z = lerp(FARTHEST_RING_Z, NEAREST_RING_Z, rng())
    const reach = getWaterHalfWidth(z) - RIPPLE_MAX_RADIUS * RIPPLE_MAX_SCALE
    const x = lerp(-reach, reach, rng())
    // The hero draws a phase jitter here; consume it so placement matches.
    rng()
    const scale = lerp(MIN_SCALE, RIPPLE_MAX_SCALE, rng())
    const distance = getCameraDistance(z)
    const rx = (RIPPLE_MAX_RADIUS * scale) / distance

    projected.push({
      cx: x / distance,
      cy: CAMERA_HEIGHT / distance,
      rx,
      ry: (rx * CAMERA_HEIGHT) / distance,
    })
  }

  if (projected.length === 0) {
    return { viewBox: `0 0 ${width} 0`, ellipses: [] }
  }

  const minX = Math.min(...projected.map((ellipse) => ellipse.cx - ellipse.rx))
  const maxX = Math.max(...projected.map((ellipse) => ellipse.cx + ellipse.rx))
  const minY = Math.min(...projected.map((ellipse) => ellipse.cy - ellipse.ry))
  const maxY = Math.max(...projected.map((ellipse) => ellipse.cy + ellipse.ry))
  const scale = width / (maxX - minX)
  const round = (value: number): number =>
    Number(formatPathNumber(value, PRECISION))
  const height = round((maxY - minY) * scale)

  return {
    viewBox: `0 0 ${width} ${height}`,
    ellipses: projected.map((ellipse) => ({
      cx: round((ellipse.cx - minX) * scale),
      cy: round((ellipse.cy - minY) * scale),
      rx: round(ellipse.rx * scale),
      ry: round(ellipse.ry * scale),
    })),
  }
}
