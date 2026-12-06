'use client'

import { useEffect } from 'react'

import type { BufferGeometry, Color } from 'three'

const OAK_OPACITY = 0.9

interface OakProps {
  geometry: BufferGeometry
  color: Color
}

export const Oak = ({ geometry, color }: OakProps) => {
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
        opacity={OAK_OPACITY}
        depthWrite={false}
        toneMapped={false}
      />
    </lineSegments>
  )
}
