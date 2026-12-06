import {
  CAMERA_POSITION,
  WATER_Y,
} from '@/components/sections/hero/scene/sceneConstants'
import {
  BANK_SPAN_RATIO,
  WATER_HALF_WIDTH_RATIO,
} from '@/components/sections/hero/scene/terrainGeometry'

const MASK_FADE_RATIO = 0.5
const REFLECTION_FADE_DEPTH = 9

const toGlslFloat = (value: number): string => value.toFixed(4)

export const WATER_GLSL = /* glsl */ `
  const float WATER_Y = ${toGlslFloat(WATER_Y)};
  const float CAMERA_Z = ${toGlslFloat(CAMERA_POSITION[2])};
  const float WATER_HALF_WIDTH_RATIO = ${toGlslFloat(WATER_HALF_WIDTH_RATIO)};
  const float BANK_SPAN_RATIO = ${toGlslFloat(BANK_SPAN_RATIO)};
  const float MASK_FADE_RATIO = ${toGlslFloat(MASK_FADE_RATIO)};
  const float REFLECTION_FADE_DEPTH = ${toGlslFloat(REFLECTION_FADE_DEPTH)};

  float getWaterMask(float x, float z) {
    float cameraDistance = CAMERA_Z - z;
    float waterHalfWidth = WATER_HALF_WIDTH_RATIO * cameraDistance;
    float fadeSpan = BANK_SPAN_RATIO * cameraDistance * MASK_FADE_RATIO;
    return 1.0 - smoothstep(waterHalfWidth, waterHalfWidth + fadeSpan, abs(x));
  }

  float getDepthFade(float depthBelowWater) {
    return 1.0 - smoothstep(0.0, REFLECTION_FADE_DEPTH, depthBelowWater);
  }
`
