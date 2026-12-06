import {
  REFLECTION_DELAY,
  REVEAL_FEATHER,
} from '@/components/sections/hero/scene/drawOnTimeline'

const GLSL_DECIMALS = 4

export const REVEAL_GLSL = /* glsl */ `
  const float REVEAL_FEATHER = ${REVEAL_FEATHER.toFixed(GLSL_DECIMALS)};
  const float REFLECTION_DELAY = ${REFLECTION_DELAY.toFixed(GLSL_DECIMALS)};

  float getRevealFactor(float reveal, float draw) {
    return smoothstep(reveal, reveal + REVEAL_FEATHER, draw);
  }
`
