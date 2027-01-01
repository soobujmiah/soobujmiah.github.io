export const membraneVertexShader = /* glsl */ `
  varying vec2 vUv;
  varying float vElevation;

  uniform float uTime;
  uniform float uScroll;

  void main() {
    vUv = uv;
    vec3 transformedPosition = position;
    float wave = sin(transformedPosition.y * 2.4 + uTime * 0.65 + uScroll * 2.4) * 0.035;
    wave += sin(transformedPosition.x * 1.7 - uTime * 0.4) * 0.018;
    transformedPosition.z += wave;
    vElevation = wave;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(transformedPosition, 1.0);
  }
`;

export const membraneFragmentShader = /* glsl */ `
  varying vec2 vUv;
  varying float vElevation;

  uniform float uTime;
  uniform float uScroll;
  uniform float uFocus;
  uniform vec3 uColor;

  void main() {
    vec2 centered = vUv - 0.5;
    float radial = 1.0 - smoothstep(0.06, 0.72, length(centered * vec2(1.0, 0.78)));
    float scan = 0.5 + 0.5 * sin(vUv.y * 130.0 - uTime * 2.1);
    float edge = smoothstep(0.015, 0.16, vUv.x) * (1.0 - smoothstep(0.84, 0.985, vUv.x));
    float vertical = smoothstep(0.02, 0.12, vUv.y) * (1.0 - smoothstep(0.88, 0.99, vUv.y));
    float rim = max(edge, vertical);
    float intensity = radial * (0.16 + scan * 0.13) * (0.7 + uScroll * 0.3);
    float focusBoost = 1.0 + uFocus * 0.55;

    vec3 color = uColor * (0.7 + scan * 0.8 + abs(vElevation) * 6.0);
    float alpha = intensity * rim * focusBoost;

    gl_FragColor = vec4(color, clamp(alpha, 0.0, 0.72));
  }
`;