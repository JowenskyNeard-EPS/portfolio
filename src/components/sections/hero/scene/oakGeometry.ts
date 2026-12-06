import { Vector3 } from 'three'

import { OAK_DRAW_WINDOWS } from '@/components/sections/hero/scene/drawOnTimeline'
import { LineBuffer } from '@/components/sections/hero/scene/lineBuffer'
import {
  OAK_SEED_OFFSET,
  createSceneRng,
} from '@/components/sections/hero/scene/rng'
import type { Rng } from '@/components/sections/hero/scene/rng'
import {
  getDepthAlpha,
  lerp,
} from '@/components/sections/hero/scene/sceneConstants'
import type { TerrainHeightSampler } from '@/components/sections/hero/scene/terrainGeometry'
import type {
  DrawWindow,
  MossAnchor,
  OakModel,
  OakPlacement,
} from '@/types/scene'

interface BranchSpec {
  origin: Vector3
  direction: Vector3
  length: number
  radius: number
  depth: number
  pathStart: number
}

interface OakContext {
  buffer: LineBuffer
  rng: Rng
  placement: OakPlacement
  anchorCandidates: MossAnchor[]
  maxPathLength: number
}

const MAX_DEPTH = 4
const CHILD_COUNT_BY_DEPTH = [0, 3, 2, 2, 0]
const DROOP_BY_DEPTH = [0, 0.42, 0.24, 0.14, 0.08]
const TAPER = 0.55
const CHILD_RADIUS_SCALE = 0.62
const CHILD_LENGTH_SCALE = 0.62
const TRUNK_LENGTH = 3.3
const TRUNK_RADIUS = 0.36
const TRUNK_LEAN = 0.3
const LIMB_COUNT = 4
const LIMB_LENGTH = 3.4
const LIMB_RADIUS_RATIO = 0.55
const STROKES_PER_RADIUS = 20
const POINTS_PER_UNIT = 7
const SEGMENT_GAP_PROBABILITY = 0.03
const MOSS_MIN_DEPTH = 1
const MOSS_MAX_DEPTH = 3
const MOSS_HANG_MIN = 0.35
const MOSS_HANG_RANGE = 0.8
const UP_AXIS = new Vector3(0, 1, 0)
const DEPTH_AXIS = new Vector3(0, 0, 1)

const getScreenPerpendicular = (direction: Vector3): Vector3 => {
  const perpendicular = new Vector3(-direction.y, direction.x, 0)

  if (perpendicular.lengthSq() < 0.01) {
    return new Vector3(1, 0, 0)
  }

  return perpendicular.normalize()
}

const getTangent = (points: Vector3[], index: number): Vector3 => {
  const previous = points[Math.max(0, index - 1)]
  const next = points[Math.min(points.length - 1, index + 1)]
  return next.clone().sub(previous).normalize()
}

const getPathLengths = (points: Vector3[], pathStart: number): number[] => {
  const pathLengths = [pathStart]

  for (let index = 1; index < points.length; index += 1) {
    pathLengths.push(
      pathLengths[index - 1] + points[index].distanceTo(points[index - 1]),
    )
  }

  return pathLengths
}

const sampleCenterline = (
  context: OakContext,
  spec: BranchSpec,
): Vector3[] => {
  const { rng, placement } = context
  const pointCount = Math.max(
    5,
    Math.round(spec.length * POINTS_PER_UNIT * placement.detail),
  )
  const side = getScreenPerpendicular(spec.direction)
  const wobbleAmount = spec.length * 0.07
  const wobblePhase = rng() * Math.PI * 2
  const droop = DROOP_BY_DEPTH[spec.depth]
  const points: Vector3[] = []

  for (let index = 0; index < pointCount; index += 1) {
    const amount = index / (pointCount - 1)
    const point = spec.origin
      .clone()
      .addScaledVector(spec.direction, spec.length * amount)
      .addScaledVector(side, Math.sin(amount * 3 + wobblePhase) * wobbleAmount * amount)

    point.y -= droop * spec.length * amount * amount
    points.push(point)
  }

  return points
}

const strokeBranch = (
  context: OakContext,
  spec: BranchSpec,
  points: Vector3[],
  pathLengths: number[],
): void => {
  const { buffer, rng, placement } = context
  const strokeCount = Math.max(
    1,
    Math.round((spec.radius / placement.scale) * STROKES_PER_RADIUS * placement.detail),
  )

  for (let strokeIndex = 0; strokeIndex < strokeCount; strokeIndex += 1) {
    const offsetAmount =
      strokeCount === 1
        ? 0
        : (strokeIndex / (strokeCount - 1)) * 2 - 1 + (rng() - 0.5) * 0.1
    const startAmount = rng() * 0.08
    const endAmount = 1 - rng() * 0.08
    let previousIndex = -1

    points.forEach((point, pointIndex) => {
      const amount = pointIndex / (points.length - 1)

      if (amount < startAmount || amount > endAmount) {
        return
      }

      const radius = spec.radius * lerp(1, TAPER, amount)
      const normal = getScreenPerpendicular(getTangent(points, pointIndex))
      const vertexIndex = buffer.addVertex(
        point.x + normal.x * offsetAmount * radius,
        point.y + normal.y * offsetAmount * radius,
        point.z,
        getDepthAlpha(point.z),
        pathLengths[pointIndex],
      )

      if (previousIndex >= 0 && rng() > SEGMENT_GAP_PROBABILITY) {
        buffer.addSegment(previousIndex, vertexIndex)
      }

      previousIndex = vertexIndex
    })
  }
}

const recordMossCandidates = (
  context: OakContext,
  spec: BranchSpec,
  points: Vector3[],
  pathLengths: number[],
): void => {
  if (spec.depth < MOSS_MIN_DEPTH || spec.depth > MOSS_MAX_DEPTH) {
    return
  }

  points.forEach((point, index) => {
    if (index < points.length * 0.3) {
      return
    }

    context.anchorCandidates.push({
      x: point.x,
      y: point.y - spec.radius * 0.5,
      z: point.z,
      hang: 0,
      reveal: pathLengths[index],
    })
  })
}

const growBranch = (context: OakContext, spec: BranchSpec): void => {
  const points = sampleCenterline(context, spec)
  const pathLengths = getPathLengths(points, spec.pathStart)

  context.maxPathLength = Math.max(
    context.maxPathLength,
    pathLengths[pathLengths.length - 1],
  )
  strokeBranch(context, spec, points, pathLengths)
  recordMossCandidates(context, spec, points, pathLengths)

  const childCount = CHILD_COUNT_BY_DEPTH[spec.depth]

  if (spec.depth >= MAX_DEPTH || childCount === 0) {
    return
  }

  for (let childIndex = 0; childIndex < childCount; childIndex += 1) {
    const { rng } = context
    const spawnAmount = lerp(0.3, 0.95, (childIndex + rng() * 0.8) / childCount)
    const pointIndex = Math.floor(spawnAmount * (points.length - 1))
    const turnSign = childIndex % 2 === 0 ? 1 : -1
    const direction = getTangent(points, pointIndex)
      .applyAxisAngle(DEPTH_AXIS, turnSign * (0.22 + rng() * 0.38))
      .applyAxisAngle(UP_AXIS, (rng() - 0.5) * 0.5)
      .normalize()

    direction.y += 0.08

    growBranch(context, {
      origin: points[pointIndex],
      direction: direction.normalize(),
      length: spec.length * (CHILD_LENGTH_SCALE + rng() * 0.14),
      radius: spec.radius * lerp(1, TAPER, spawnAmount) * CHILD_RADIUS_SCALE,
      depth: spec.depth + 1,
      pathStart: pathLengths[pointIndex],
    })
  }
}

const growLimbs = (
  context: OakContext,
  trunkSpec: BranchSpec,
  trunkPoints: Vector3[],
  trunkPathLengths: number[],
): void => {
  const { rng, placement } = context

  for (let limbIndex = 0; limbIndex < LIMB_COUNT; limbIndex += 1) {
    const isAwayLimb = limbIndex === LIMB_COUNT - 1
    const reach = isAwayLimb ? -placement.reachDirection : placement.reachDirection
    const elevation = -0.05 + rng() * 0.35
    const spawnAmount = lerp(0.5, 1, limbIndex / (LIMB_COUNT - 1))
    const spawnIndex = Math.floor(spawnAmount * (trunkPoints.length - 1))
    const origin = trunkPoints[spawnIndex]
    const lengthRatio = isAwayLimb ? 0.55 : 0.8 + rng() * 0.5

    growBranch(context, {
      origin,
      direction: new Vector3(
        reach * Math.cos(elevation),
        Math.sin(elevation),
        (rng() - 0.5) * 0.7,
      ).normalize(),
      length: LIMB_LENGTH * placement.scale * lengthRatio,
      radius: trunkSpec.radius * LIMB_RADIUS_RATIO,
      depth: 1,
      pathStart: trunkPathLengths[spawnIndex],
    })
  }
}

const normalizeReveals = (
  context: OakContext,
  drawWindow: DrawWindow,
): void => {
  const getReveal = (pathLength: number): number => {
    return lerp(
      drawWindow.start,
      drawWindow.end,
      pathLength / context.maxPathLength,
    )
  }

  context.buffer.remapReveals(getReveal)
  context.anchorCandidates.forEach((candidate) => {
    candidate.reveal = getReveal(candidate.reveal)
  })
}

const pickMossAnchors = (
  context: OakContext,
  sampleHeight: TerrainHeightSampler,
): MossAnchor[] => {
  const { rng, placement, anchorCandidates } = context
  const anchors: MossAnchor[] = []

  for (let index = 0; index < placement.mossStrandCount; index += 1) {
    const candidate = anchorCandidates[Math.floor(rng() * anchorCandidates.length)]
    const groundClearance = candidate.y - sampleHeight(candidate.x, candidate.z) - 0.1
    const hang = (MOSS_HANG_MIN + rng() * MOSS_HANG_RANGE) * placement.scale

    anchors.push({
      x: candidate.x + (rng() - 0.5) * 0.12 * placement.scale,
      y: candidate.y,
      z: candidate.z + (rng() - 0.5) * 0.3 * placement.scale,
      hang: Math.max(0.2, Math.min(hang, groundClearance)),
      reveal: candidate.reveal,
    })
  }

  return anchors
}

export const createOak = (
  placement: OakPlacement,
  sampleHeight: TerrainHeightSampler,
): OakModel => {
  const context: OakContext = {
    buffer: new LineBuffer(),
    rng: createSceneRng(OAK_SEED_OFFSET + placement.seedOffset),
    placement,
    anchorCandidates: [],
    maxPathLength: 0,
  }
  const lean = TRUNK_LEAN * placement.reachDirection
  const trunkSpec: BranchSpec = {
    origin: new Vector3(
      placement.x,
      sampleHeight(placement.x, placement.z),
      placement.z,
    ),
    direction: new Vector3(Math.sin(lean), Math.cos(lean), 0),
    length: TRUNK_LENGTH * placement.scale,
    radius: TRUNK_RADIUS * placement.scale,
    depth: 0,
    pathStart: 0,
  }
  const trunkPoints = sampleCenterline(context, trunkSpec)
  const trunkPathLengths = getPathLengths(trunkPoints, 0)

  context.maxPathLength = trunkPathLengths[trunkPathLengths.length - 1]
  strokeBranch(context, trunkSpec, trunkPoints, trunkPathLengths)
  growLimbs(context, trunkSpec, trunkPoints, trunkPathLengths)
  normalizeReveals(context, OAK_DRAW_WINDOWS[placement.id])

  return {
    id: placement.id,
    geometry: context.buffer.toGeometry(),
    anchors: pickMossAnchors(context, sampleHeight),
  }
}
