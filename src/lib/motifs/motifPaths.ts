import 'server-only'

import { createBoatGeometry, createWakeGeometry } from '@/components/sections/hero/scene/boatGeometry'
import { createMossGeometry } from '@/components/sections/hero/scene/mossGeometry'
import { createOak } from '@/components/sections/hero/scene/oakGeometry'
import { createTerrainHeightSampler } from '@/components/sections/hero/scene/terrainGeometry'
import { geometryToPathData } from '@/lib/motifs/geometryToPathData'
import type { GeometryPathData } from '@/lib/motifs/geometryToPathData'
import { getProjectedBounds, mergeBounds } from '@/lib/motifs/projectGeometry'
import type { MotifPath } from '@/types/motif'
import type { OakModel, OakPlacement } from '@/types/scene'

export { createBankPath } from '@/lib/motifs/bankPath'
export { createRippleEllipses } from '@/lib/motifs/ripplePath'

interface OakPathOptions {
  detail: number
  mossStrandCount: number
  width: number
}

const FAR_LEFT_PLACEMENT: Omit<OakPlacement, 'mossStrandCount' | 'detail'> = {
  id: 'far-left',
  x: -15,
  z: -32,
  scale: 0.42,
  reachDirection: 1,
  seedOffset: 3,
}
const MOSS_SOURCE_OAK_DETAIL = 0.3
const BOAT_MIN_ALPHA = 0.55

const getViewBox = ({ width, height }: GeometryPathData): string => {
  return `0 0 ${width} ${height}`
}

const createFarLeftOak = (detail: number, mossStrandCount: number): OakModel => {
  return createOak(
    { ...FAR_LEFT_PLACEMENT, detail, mossStrandCount },
    createTerrainHeightSampler(),
  )
}

export const createOakPath = ({
  detail,
  mossStrandCount,
  width,
}: OakPathOptions): MotifPath => {
  const oak = createFarLeftOak(detail, mossStrandCount)
  const mossGeometry = createMossGeometry(oak.anchors)
  const sharedBounds = mergeBounds([
    getProjectedBounds(oak.geometry),
    getProjectedBounds(mossGeometry),
  ])
  const oakPath = geometryToPathData(oak.geometry, { width, sharedBounds })

  if (mossStrandCount === 0) {
    return { viewBox: getViewBox(oakPath), paths: [oakPath.d] }
  }

  const mossPath = geometryToPathData(mossGeometry, { width, sharedBounds })

  return { viewBox: getViewBox(oakPath), paths: [oakPath.d, mossPath.d] }
}

export const createMossPath = (strandCount: number, width: number): MotifPath => {
  const oak = createFarLeftOak(MOSS_SOURCE_OAK_DETAIL, strandCount)
  const mossPath = geometryToPathData(createMossGeometry(oak.anchors), { width })

  return { viewBox: getViewBox(mossPath), paths: [mossPath.d] }
}

const createBoatFrame = (width: number): GeometryPathData[] => {
  const boatGeometry = createBoatGeometry()
  const wakeGeometry = createWakeGeometry()
  const sharedBounds = mergeBounds([
    getProjectedBounds(boatGeometry, BOAT_MIN_ALPHA),
    getProjectedBounds(wakeGeometry),
  ])

  return [
    geometryToPathData(boatGeometry, {
      width,
      minAlpha: BOAT_MIN_ALPHA,
      sharedBounds,
    }),
    geometryToPathData(wakeGeometry, { width, sharedBounds }),
  ]
}

export const createBoatPath = (width: number): MotifPath => {
  const [boatPath] = createBoatFrame(width)

  return { viewBox: getViewBox(boatPath), paths: [boatPath.d] }
}

export const createWakePath = (width: number): MotifPath => {
  const [, wakePath] = createBoatFrame(width)

  return { viewBox: getViewBox(wakePath), paths: [wakePath.d] }
}
