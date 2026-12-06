'use client'

import { useEffect, useMemo } from 'react'

import type { Color } from 'three'

import { createTerrainGeometry } from '@/components/sections/hero/scene/terrainGeometry'
import type { TerrainHeightSampler } from '@/components/sections/hero/scene/terrainGeometry'

const TERRAIN_OPACITY = 0.6

interface TerrainProps {
  color: Color
  sampleHeight: TerrainHeightSampler
}

export const Terrain = ({ color, sampleHeight }: TerrainProps) => {
  const geometry = useMemo(
    () => createTerrainGeometry(sampleHeight),
    [sampleHeight],
  )

  useEffect(() => {
    return () => {
      geometry.dispose()
    }
  }, [geometry])

  return (
    <lineSegments geometry={geometry} frustumCulled={false}>
      <lineBasicMaterial
        color={color}
        vertexColors
        transparent
        opacity={TERRAIN_OPACITY}
        depthWrite={false}
        toneMapped={false}
      />
    </lineSegments>
  )
}
