'use client'

import { useMemo } from 'react'

import { Birds } from '@/components/sections/hero/scene/Birds'
import { Clouds } from '@/components/sections/hero/scene/Clouds'
import { Moon } from '@/components/sections/hero/scene/Moon'
import { Stars } from '@/components/sections/hero/scene/Stars'
import { getMoonPhase } from '@/components/sections/hero/scene/moonPhase'
import type { SceneColors } from '@/components/sections/hero/scene/sceneColors'
import { getSkyBrightness } from '@/components/sections/hero/scene/skyTime'
import type { SceneUniforms } from '@/types/scene'

interface SkyLayerProps {
  colors: SceneColors
  uniforms: SceneUniforms
  isAnimated: boolean
}

export const SkyLayer = ({ colors, uniforms, isAnimated }: SkyLayerProps) => {
  const moonPhase = useMemo(() => getMoonPhase(new Date()), [])
  const brightness = useMemo(() => getSkyBrightness(new Date()), [])

  return (
    <>
      <Stars
        color={colors.paper}
        brightness={brightness}
        timeUniform={uniforms.time}
        drawUniform={uniforms.draw}
      />
      <Moon
        color={colors.paper}
        moonPhase={moonPhase}
        brightness={brightness}
        drawUniform={uniforms.draw}
      />
      <Clouds
        color={colors.mist}
        timeUniform={uniforms.time}
        drawUniform={uniforms.draw}
      />
      {isAnimated ? (
        <Birds
          color={colors.paper}
          timeUniform={uniforms.time}
          drawUniform={uniforms.draw}
        />
      ) : null}
    </>
  )
}
