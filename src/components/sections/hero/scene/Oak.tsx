'use client'

import { useEffect, useMemo } from 'react'

import type { BufferGeometry, Color } from 'three'

import { createRevealLineMaterial } from '@/components/sections/hero/scene/revealMaterial'
import type { SceneDrawUniform } from '@/types/scene'

const OAK_OPACITY = 0.9
const OAK_RENDER_ORDER = 1

interface OakProps {
  geometry: BufferGeometry
  color: Color
  drawUniform: SceneDrawUniform
}

export const Oak = ({ geometry, color, drawUniform }: OakProps) => {
  const material = useMemo(
    () => createRevealLineMaterial(color, OAK_OPACITY, drawUniform),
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
      renderOrder={OAK_RENDER_ORDER}
      frustumCulled={false}
    />
  )
}
