export const BIRDS_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uDraw;
  uniform float uFlapRate;
  uniform float uFlapAmount;
  uniform float uFadeDuration;

  attribute float aWing;
  attribute vec3 aCenter;
  attribute vec4 aPath;
  attribute vec2 aBird;

  varying float vAlpha;

  void main() {
    float pathAngle = uTime * aPath.z + aPath.w;
    float flapRate = uFlapRate * (0.85 + 0.3 * fract(aPath.w * 2.7));
    float flap = sin(uTime * flapRate + aPath.w * 5.0);

    vec3 glyph = position * aBird.x;
    glyph.y += aWing * flap * uFlapAmount * aBird.x;

    vec3 point = aCenter + glyph;
    point.x += aPath.x * sin(pathAngle);
    point.y += aPath.y * sin(pathAngle * 2.0);

    vAlpha = smoothstep(aBird.y, aBird.y + uFadeDuration, uDraw);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(point, 1.0);
  }
`

export const BIRDS_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;

  varying float vAlpha;

  void main() {
    gl_FragColor = vec4(uColor, vAlpha * uOpacity);
    #include <colorspace_fragment>
  }
`
