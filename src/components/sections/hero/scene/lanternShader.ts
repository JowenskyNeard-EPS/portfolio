const FLICKER_GLSL = /* glsl */ `
  float getFlicker(float time, float seed, float amplitude) {
    float wave = 0.6 * sin(time * 6.3 + seed) + 0.4 * sin(time * 11.9 + seed * 2.3);
    return 1.0 + amplitude * wave;
  }
`

export const GLOW_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uSeed;
  uniform float uFlickerAmp;
  uniform float uDraw;
  uniform float uAppearStart;
  uniform float uAppearEnd;

  varying vec2 vUv;
  varying float vFlicker;
  varying float vAppear;

  ${FLICKER_GLSL}

  void main() {
    vUv = uv;
    vFlicker = getFlicker(uTime, uSeed, uFlickerAmp);
    vAppear = smoothstep(uAppearStart, uAppearEnd, uDraw);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

export const GLOW_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;

  varying vec2 vUv;
  varying float vFlicker;
  varying float vAppear;

  const float FALLOFF_POWER = 2.4;

  void main() {
    float radial = clamp(length(vUv - 0.5) * 2.0, 0.0, 1.0);
    float falloff = pow(1.0 - radial, FALLOFF_POWER);
    gl_FragColor = vec4(uColor, falloff * uOpacity * vFlicker * vAppear);
    #include <colorspace_fragment>
  }
`

export const STREAK_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uSeed;
  uniform float uFlickerAmp;
  uniform float uDraw;
  uniform float uAppearStart;
  uniform float uAppearEnd;

  attribute float aPhase;
  attribute float aDepth;

  varying float vAlpha;

  ${FLICKER_GLSL}

  void main() {
    float drift = sin(uTime * 2.4 + aPhase) * 0.04 * (0.4 + aDepth);
    float stretch = 1.0 + 0.35 * sin(uTime * 1.7 + aPhase * 1.3);
    float glint = 0.55 + 0.45 * sin(uTime * 3.1 + aPhase * 2.0);

    vec3 shimmered = position;
    shimmered.x = shimmered.x * stretch + drift;

    float appear = smoothstep(uAppearStart, uAppearEnd, uDraw);
    vAlpha = (1.0 - aDepth) * glint * getFlicker(uTime, uSeed, uFlickerAmp) * appear;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(shimmered, 1.0);
  }
`

export const STREAK_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;

  varying float vAlpha;

  void main() {
    gl_FragColor = vec4(uColor, vAlpha * uOpacity);
    #include <colorspace_fragment>
  }
`
