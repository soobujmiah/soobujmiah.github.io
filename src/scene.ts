import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function createEngineeringScene(canvas: HTMLCanvasElement): void {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'low-power' });
  } catch {
    canvas.closest('.hero-scene')?.classList.add('webgl-unavailable');
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setSize(Math.max(canvas.clientWidth, 1), Math.max(canvas.clientHeight, 1), false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x07100e, 0.032);
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  camera.position.set(0, 1.5, 12);
  const lookTarget = { x: 0, y: 0.15, z: -2.2 };
  const world = new THREE.Group();
  scene.add(world);

  const emerald = new THREE.MeshStandardMaterial({ color: 0x174b3a, metalness: 0.72, roughness: 0.28 });
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x101c19, metalness: 0.84, roughness: 0.34 });
  const glow = new THREE.MeshBasicMaterial({ color: 0x5cf2b2, transparent: true, opacity: 0.78 });
  const platform = new THREE.Mesh(new THREE.CylinderGeometry(4.5, 4.8, 0.22, 96), darkMetal);
  platform.position.y = -2.3;
  world.add(platform);
  const innerPlatform = new THREE.Mesh(new THREE.CylinderGeometry(2.7, 2.9, 0.08, 96), emerald);
  innerPlatform.position.y = -2.14;
  world.add(innerPlatform);

  const rings: THREE.Mesh[] = [];
  for (let i = 0; i < 5; i++) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(2.2 + i * 0.58, i === 0 ? 0.018 : 0.009, 8, 160), i % 2 ? glow : emerald);
    ring.rotation.x = Math.PI / 2 + (i % 2 ? 0.08 : -0.05);
    ring.rotation.z = i * 0.17;
    ring.position.y = -2.04 + i * 0.018;
    world.add(ring);
    rings.push(ring);
  }

  const portal = new THREE.Group();
  portal.position.set(0, 0.2, -2.8);
  world.add(portal);
  for (let i = 0; i < 3; i++) {
    const frame = new THREE.Mesh(new THREE.TorusGeometry(2.4 - i * 0.27, 0.035, 8, 6), i === 1 ? glow : darkMetal);
    frame.scale.set(0.78 + i * 0.12, 1.25 + i * 0.16, 1);
    frame.rotation.z = Math.PI / 6;
    frame.position.z = -i * 0.22;
    portal.add(frame);
  }

  const shaderMaterial = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: { uTime: { value: 0 }, uScroll: { value: 0 }, uColor: { value: new THREE.Color(0x2bdc91) } },
    vertexShader: `
      varying vec2 vUv;
      varying float vWave;
      uniform float uTime;
      uniform float uScroll;
      void main() {
        vUv = uv;
        vec3 p = position;
        float wave = sin(p.y * 3.2 + uTime * 0.7 + uScroll * 2.0) * 0.035;
        p.z += wave;
        vWave = wave;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,
    fragmentShader: `
      varying vec2 vUv;
      varying float vWave;
      uniform float uTime;
      uniform float uScroll;
      uniform vec3 uColor;
      void main() {
        float radial = 1.0 - smoothstep(0.08, 0.72, length((vUv - 0.5) * vec2(1.0, 0.72)));
        float scan = 0.5 + 0.5 * sin(vUv.y * 115.0 - uTime * 1.8);
        float edge = smoothstep(0.02, 0.18, vUv.x) * (1.0 - smoothstep(0.82, 0.98, vUv.x));
        float alpha = radial * edge * (0.07 + scan * 0.11) * (0.75 + uScroll * 0.25);
        vec3 color = uColor * (0.65 + scan * 0.6 + abs(vWave) * 3.0);
        gl_FragColor = vec4(color, alpha);
      }
    `
  });
  const membrane = new THREE.Mesh(new THREE.PlaneGeometry(3.1, 4.5, 32, 48), shaderMaterial);
  membrane.position.set(0, 0.22, -3.25);
  portal.add(membrane);

  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.42, 2), new THREE.MeshStandardMaterial({ color: 0x2bdc91, emissive: 0x0b6d45, emissiveIntensity: 2.2, metalness: 0.38, roughness: 0.2 }));
  core.position.set(0, 0.35, -1.2);
  portal.add(core);

  const architecture = new THREE.Group();
  world.add(architecture);
  for (let i = 0; i < 18; i++) {
    const angle = (i / 18) * Math.PI * 2;
    const radius = 5.4 + (i % 3) * 0.42;
    const height = 1.5 + (i % 4) * 0.48;
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.12, height, 0.16), i % 4 === 0 ? emerald : darkMetal);
    pillar.position.set(Math.cos(angle) * radius, -1.4 + height / 2, Math.sin(angle) * radius - 1.5);
    pillar.rotation.y = -angle;
    architecture.add(pillar);
  }

  const projectObjects = new THREE.Group();
  projectObjects.position.set(0, -0.1, -4.6);
  world.add(projectObjects);
  const projectColors = [0x3c9b77, 0x6aa18b, 0x40d39a, 0xb2a47a];
  for (let i = 0; i < 4; i++) {
    const group = new THREE.Group();
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.9, 0.12), darkMetal);
    const accent = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.018, 6, 48), new THREE.MeshBasicMaterial({ color: projectColors[i] }));
    accent.position.z = 0.09;
    const node = new THREE.Mesh(new THREE.IcosahedronGeometry(0.12 + i * 0.018, 1), new THREE.MeshStandardMaterial({ color: projectColors[i], emissive: projectColors[i], emissiveIntensity: 0.55, metalness: 0.45, roughness: 0.3 }));
    node.position.z = 0.2;
    group.add(base, accent, node);
    group.position.set((i - 1.5) * 1.35, 0, 0);
    projectObjects.add(group);
  }

  const points = new Float32Array(320 * 3);
  for (let i = 0; i < 320; i++) {
    const radius = 5 + Math.random() * 11;
    const angle = Math.random() * Math.PI * 2;
    points[i * 3] = Math.cos(angle) * radius;
    points[i * 3 + 1] = (Math.random() - 0.5) * 9;
    points[i * 3 + 2] = -Math.random() * 18;
  }
  const particleGeometry = new THREE.BufferGeometry();
  particleGeometry.setAttribute('position', new THREE.BufferAttribute(points, 3));
  const particleMaterial = new THREE.PointsMaterial({ color: 0x71cba6, size: 0.018, transparent: true, opacity: 0.52, sizeAttenuation: true });
  const particles = new THREE.Points(particleGeometry, particleMaterial);
  world.add(particles);

  const ambient = new THREE.AmbientLight(0x9bc9b3, 0.72);
  const key = new THREE.DirectionalLight(0xc7f5df, 2.2);
  key.position.set(-3, 6, 5);
  const rim = new THREE.PointLight(0x20d78b, 34, 16, 2);
  rim.position.set(0, 1, -3);
  scene.add(ambient, key, rim);

  const motion = { scroll: 0, cameraX: 0, cameraY: 1.5, cameraZ: 12, targetX: 0, targetY: 0.15, targetZ: -2.2 };
  if (!reducedMotion) {
    const timeline = gsap.timeline({
      scrollTrigger: { trigger: 'main', start: 'top top', end: 'bottom bottom', scrub: 1 }
    });
    timeline.to(motion, { scroll: 0.2, cameraX: 0.7, cameraY: 1.1, cameraZ: 9.2, targetX: 0.1, targetY: 0.2, targetZ: -2.6, duration: 1 });
    timeline.to(motion, { scroll: 0.42, cameraX: -1.1, cameraY: 1.2, cameraZ: 10.8, targetX: -0.3, targetY: 0.0, targetZ: -3.1, duration: 1 });
    timeline.to(motion, { scroll: 0.65, cameraX: 1.4, cameraY: 0.9, cameraZ: 11.6, targetX: 0.5, targetY: -0.1, targetZ: -3.6, duration: 1 });
    timeline.to(motion, { scroll: 0.88, cameraX: 0.2, cameraY: 1.0, cameraZ: 12.2, targetX: 0.0, targetY: 0.0, targetZ: -3.0, duration: 1 });
    timeline.to(motion, { scroll: 1, cameraX: 0, cameraY: 1.25, cameraZ: 13.2, targetX: 0, targetY: 0.15, targetZ: -2.4, duration: 0.5 });
  }

  let frame = 0;
  let visible = false;
  const clock = new THREE.Clock();
  const render = () => {
    if (!visible) return;
    frame = requestAnimationFrame(render);
    const elapsed = clock.getElapsedTime();
    if (!reducedMotion) {
      camera.position.set(motion.cameraX, motion.cameraY, motion.cameraZ);
      camera.lookAt(motion.targetX, motion.targetY, motion.targetZ);
      portal.rotation.y = Math.sin(elapsed * 0.18) * 0.08 + motion.scroll * 0.42;
      core.rotation.x = elapsed * 0.18;
      core.rotation.y = elapsed * 0.25;
      rings.forEach((ring, index) => { ring.rotation.z += (index % 2 ? -1 : 1) * 0.00022; });
      particles.rotation.y = elapsed * 0.014;
      projectObjects.children.forEach((object, index) => {
        object.rotation.y = Math.sin(elapsed * 0.45 + index) * 0.12;
        object.position.y = Math.sin(elapsed * 0.7 + index * 1.3) * 0.08;
      });
      shaderMaterial.uniforms.uTime.value = elapsed;
      shaderMaterial.uniforms.uScroll.value = motion.scroll;
    } else {
      camera.lookAt(0, 0.15, -2.2);
    }
    renderer.render(scene, camera);
  };
  const resize = () => {
    const width = Math.max(canvas.clientWidth, 1);
    const height = Math.max(canvas.clientHeight, 1);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  };
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);
  const visibilityObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && !frame) render();
    if (!visible && frame) { cancelAnimationFrame(frame); frame = 0; }
  });
  visibilityObserver.observe(canvas);
  resize();
  render();
  window.addEventListener('pagehide', () => {
    cancelAnimationFrame(frame);
    resizeObserver.disconnect();
    visibilityObserver.disconnect();
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    scene.traverse((object) => {
      if (object instanceof THREE.Mesh || object instanceof THREE.Points) {
        object.geometry.dispose();
        const materials = Array.isArray(object.material) ? object.material : [object.material];
        materials.forEach((material) => material.dispose());
      }
    });
    renderer.dispose();
  }, { once: true });
}
