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
  renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x07100e, 0.038);
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 90);
  camera.position.set(0, 1.5, 12);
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
  const points = new Float32Array(360 * 3);
  for (let i = 0; i < 360; i++) {
    const radius = 5 + Math.random() * 11;
    const angle = Math.random() * Math.PI * 2;
    points[i * 3] = Math.cos(angle) * radius;
    points[i * 3 + 1] = (Math.random() - 0.5) * 9;
    points[i * 3 + 2] = -Math.random() * 18;
  }
  const particleGeometry = new THREE.BufferGeometry();
  particleGeometry.setAttribute('position', new THREE.BufferAttribute(points, 3));
  const particles = new THREE.Points(particleGeometry, new THREE.PointsMaterial({ color: 0x71cba6, size: 0.018, transparent: true, opacity: 0.52, sizeAttenuation: true }));
  world.add(particles);

  const ambient = new THREE.AmbientLight(0x9bc9b3, 0.72);
  const key = new THREE.DirectionalLight(0xc7f5df, 2.2);
  key.position.set(-3, 6, 5);
  const rim = new THREE.PointLight(0x20d78b, 34, 16, 2);
  rim.position.set(0, 1, -3);
  scene.add(ambient, key, rim);

  const state = { progress: 0 };
  if (!reducedMotion) {
    gsap.to(state, { progress: 1, ease: 'none', scrollTrigger: { trigger: '#home', start: 'top top', end: 'bottom top', scrub: 1 } });
    gsap.to(camera.position, { x: 0.8, y: 1.15, z: 9.4, ease: 'none', scrollTrigger: { trigger: '#home', start: 'top top', end: 'bottom top', scrub: 1 } });
  }

  let frame = 0;
  let visible = true;
  const render = () => {
    if (!visible) return;
    frame = requestAnimationFrame(render);
    if (!reducedMotion) {
      const t = performance.now() * 0.00018;
      portal.rotation.y = Math.sin(t) * 0.08 + state.progress * 0.42;
      core.rotation.x += 0.0018;
      core.rotation.y += 0.0025;
      rings.forEach((ring, index) => { ring.rotation.z += (index % 2 ? -1 : 1) * 0.00022; });
      particles.rotation.y = t * 0.08;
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
  render();
  window.addEventListener('pagehide', () => {
    cancelAnimationFrame(frame);
    resizeObserver.disconnect();
    visibilityObserver.disconnect();
    renderer.dispose();
    particleGeometry.dispose();
    [emerald, darkMetal, glow].forEach((material) => material.dispose());
  }, { once: true });
}
