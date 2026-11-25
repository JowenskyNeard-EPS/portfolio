uniform float uTime;
uniform float uProgress;
uniform vec2 uMouse;
uniform vec2 uResolution;

varying vec2 vUv;

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  vec2 aspect = vec2(uResolution.x / uResolution.y, 1.0);
  vec2 st = (uv - 0.5) * aspect;

  float noise = snoise(vec3(st * 2.5, uTime * 0.12));
  float grain = snoise(vec3(st * 8.0, uTime * 0.2)) * 0.35;
  float field = noise * 0.5 + grain;

  float reveal = smoothstep(0.0, 1.0, uProgress);
  float legibility = smoothstep(0.55, 0.92, uProgress);
  field *= mix(0.15, 1.0, legibility);

  vec2 mouseUv = uMouse * aspect - (aspect - 1.0) * 0.5;
  float lightDist = distance(st, mouseUv - vec2(0.5) * aspect + vec2(0.25));
  float light = 1.0 - smoothstep(0.0, 0.65, lightDist);
  float radial = light * reveal * 0.35;

  vec3 voidColor = vec3(0.0196, 0.0196, 0.0196);
  vec3 ink = vec3(0.039, 0.039, 0.039);
  vec3 signal = vec3(0.12, 0.12, 0.11);

  vec3 color = mix(voidColor, ink + signal * field + radial, reveal);

  gl_FragColor = vec4(color, 1.0);
}
