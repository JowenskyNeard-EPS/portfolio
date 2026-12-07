'use client'

import { useEffect, useMemo } from 'react'

import type { Color } from 'three'

import { createMoonGeometry } from '@/components/sections/hero/scene/moonGeometry'
import { createRevealLineMaterial } from '@/components/sections/hero/scene/revealMaterial'
import type { MoonPhase, SceneDrawUniform } from '@/types/scene'

const MOON_OPACITY = 0.9

interface MoonProps {
  color: Color
  moonPhase: MoonPhase
  moonScreenX: number
  brightness: number
  drawUniform: SceneDrawUniform
}

export const Moon = ({
  color,
  moonPhase,
  moonScreenX,
  brightness,
  drawUniform,
}: MoonProps) => {
  const geometry = useMemo(
    () => createMoonGeometry(moonPhase, moonScreenX),
    [moonPhase, moonScreenX],
  )
  const material = useMemo(
    () =>
      createRevealLineMaterial(color, MOON_OPACITY * brightness, drawUniform),
    [color, brightness, drawUniform],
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
