import { createOak } from '@/components/sections/hero/scene/oakGeometry'
import type { TerrainHeightSampler } from '@/components/sections/hero/scene/terrainGeometry'
import type { OakModel, OakPlacement } from '@/types/scene'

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

export const createOaks = (sampleHeight: TerrainHeightSampler): OakModel[] => {
  return OAK_PLACEMENTS.map((placement) => createOak(placement, sampleHeight))
}
