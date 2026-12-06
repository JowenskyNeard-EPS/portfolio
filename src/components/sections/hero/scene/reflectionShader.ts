import { WATER_GLSL } from '@/components/sections/hero/scene/waterGlsl'

export const REFLECTION_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uRippleAmp;

  attribute vec4 color;

  varying float vAlpha;

  const float RIPPLE_FREQUENCY = 2.4;
  const float RIPPLE_SPEED = 1.3;

  ${WATER_GLSL}

  void main() {
    float depthBelowWater = max(position.y - WATER_Y, 0.0);
    float ripple = sin(depthBelowWater * RIPPLE_FREQUENCY + uTime * RIPPLE_SPEED);

    vec3 displaced = position;
    displaced.x += ripple * uRippleAmp * depthBelowWater;

    float waterMask = getWaterMask(position.x, position.z);
    vAlpha = color.a * getDepthFade(depthBelowWater) * waterMask;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
  }
`

export const REFLECTION_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;

  varying float vAlpha;

  void main() {
    gl_FragColor = vec4(uColor, vAlpha * uOpacity);
    #include <colorspace_fragment>
  }
`
