'use client'

import { useEffect, useMemo } from 'react'

import type { Color } from 'three'

import { createRevealLineMaterial } from '@/components/sections/hero/scene/revealMaterial'
import { createTerrainGeometry } from '@/components/sections/hero/scene/terrainGeometry'
import type { TerrainHeightSampler } from '@/components/sections/hero/scene/terrainGeometry'
import type { SceneDrawUniform } from '@/types/scene'

const TERRAIN_OPACITY = 0.6

interface TerrainProps {
  color: Color
  sampleHeight: TerrainHeightSampler
  drawUniform: SceneDrawUniform
}

export const Terrain = ({ color, sampleHeight, drawUniform }: TerrainProps) => {
  const geometry = useMemo(
    () => createTerrainGeometry(sampleHeight),
    [sampleHeight],
  )
  const material = useMemo(
    () => createRevealLineMaterial(color, TERRAIN_OPACITY, drawUniform),
    [color, drawUniform],
  )

  useEffect(() => {
    return () => {
      geometry.dispose()
    }
  }, [geometry])

  useEffect(() => {
    return () => {
      material.dispose()
    }
  }, [material])

  return (
    <lineSegments
      geometry={geometry}
      material={material}
      frustumCulled={false}
    />
  )
}
