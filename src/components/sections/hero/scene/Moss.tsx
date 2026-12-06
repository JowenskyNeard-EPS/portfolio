'use client'

import { useEffect } from 'react'

import type { BufferGeometry, ShaderMaterial } from 'three'

interface MossProps {
  geometry: BufferGeometry
  material: ShaderMaterial
}

export const Moss = ({ geometry, material }: MossProps) => {
  useEffect(() => {
    return () => {
      geometry.dispose()
      material.dispose()
    }
  }, [geometry, material])

  return (
    <lineSegments
      geometry={geometry}
      material={material}
      frustumCulled={false}
    />
  )
}
