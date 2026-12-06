import { AdditiveBlending, ShaderMaterial } from 'three'
import type { Color } from 'three'

import { LANTERN_APPEAR_WINDOW } from '@/components/sections/hero/scene/drawOnTimeline'
import {
  GLOW_FRAGMENT_SHADER,
  GLOW_VERTEX_SHADER,
  STREAK_FRAGMENT_SHADER,
  STREAK_VERTEX_SHADER,
} from '@/components/sections/hero/scene/lanternShader'
import type { SceneDrawUniform, SceneTimeUniform } from '@/types/scene'

const GLOW_OPACITY = 0.85
const STREAK_OPACITY = 0.55

interface LanternMaterialOptions {
  color: Color
  seed: number
  timeUniform: SceneTimeUniform
  drawUniform: SceneDrawUniform
}

const createLanternUniforms = (
  options: LanternMaterialOptions,
  opacity: number,
) => ({
  uTime: options.timeUniform,
  uDraw: options.drawUniform,
  uAppearStart: { value: LANTERN_APPEAR_WINDOW.start },
  uAppearEnd: { value: LANTERN_APPEAR_WINDOW.end },
  uSeed: { value: options.seed },
  uFlickerAmp: { value: 0 },
  uColor: { value: options.color },
  uOpacity: { value: opacity },
})

export const createGlowMaterial = (
  options: LanternMaterialOptions,
): ShaderMaterial => {
  return new ShaderMaterial({
    vertexShader: GLOW_VERTEX_SHADER,
    fragmentShader: GLOW_FRAGMENT_SHADER,
    uniforms: createLanternUniforms(options, GLOW_OPACITY),
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  })
}

export const createStreakMaterial = (
  options: LanternMaterialOptions,
): ShaderMaterial => {
  return new ShaderMaterial({
    vertexShader: STREAK_VERTEX_SHADER,
    fragmentShader: STREAK_FRAGMENT_SHADER,
    uniforms: createLanternUniforms(options, STREAK_OPACITY),
    transparent: true,
    depthWrite: false,
  })
}
