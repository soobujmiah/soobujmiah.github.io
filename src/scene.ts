import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { membraneFragmentShader, membraneVertexShader } from './shaders';

gsap.registerPlugin(ScrollTrigger);

export interface EngineeringScene {
  setMotionPaused(paused: boolean): void;
  setFocusProject(projectId: string | null): void;
  destroy(): void;
}

interface ProjectFocus {
  x: number;
  y: number;
  z: number;
  targetX: number;
  targetY: number;
  targetZ: number;
}

const PROJECT_FOCUS: Record<string, ProjectFocus> = {
  ternux: { x: -2.4, y: 0.8, z: -3.2, targetX: -2.6, targetY: 1.1, targetZ: -9.5 },
  adt: { x: -0.8, y: 0.7, z: -3.4, targetX: -1.4, targetY: 1.1, targetZ: -9.5 },
  droidnux: { x: 0.8, y: 0.8, z: -3.4, targetX: 1.4, targetY: 1.1, targetZ: -9.5 },
  songjog: { x: 2.4, y: 0.8, z: -3.2, targetX: 2.6, targetY: 1.1, targetZ: -9.5 },
};

function mulberry32(seed: number): () => number {
  let value = seed >>> 0;
  return () => {
    value += 0x6d2b79f5;
    let t = value;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createMaterials() {
  const graphite = new THREE.MeshStandardMaterial({
    color: 0x0b1411,
    metalness: 0.9,
    roughness: 0.34,
  });
  const darkMetal = new THREE.MeshStandardMaterial({
    color: 0x111d19,
    metalness: 0.92,
    roughness: 0.3,
  });
  const brushed = new THREE.MeshStandardMaterial({
    color: 0x71837a,
    metalness: 1,
    roughness: 0.38,
  });
  const emerald = new THREE.MeshStandardMaterial({
    color: 0x0d4231,
    emissive: 0x1d9f6d,
    emissiveIntensity: 0.9,
    metalness: 0.55,
    roughness: 0.24,
  });
  const glow = new THREE.MeshBasicMaterial({
    color: 0x6cf5bd,
    transparent: true,
    opacity: 0.85,
  });
  const cyanGlow = new THREE.MeshBasicMaterial({
    color: 0x55bfff,
    transparent: true,
    opacity: 0.7,
  });

  return { graphite, darkMetal, brushed, emerald, glow, cyanGlow };
}

export function createEngineeringScene(
  canvas: HTMLCanvasElement,
  options: { reducedMotion: boolean; motionPaused: boolean; onReady: () => void },
): EngineeringScene {
  const testCanvas = document.createElement('canvas');
  if (!testCanvas.getContext('webgl2')) {
    throw new Error('WEBGL2_UNAVAILABLE');
  }

  const reducedMotion = options.reducedMotion;
  let paused = options.motionPaused;
  let needsRender = true;
  let frame = 0;
  let visible = false;
  let elapsed = 0;
  let lastTime = performance.now();
  let destroyed = false;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: false,
    powerPreference: 'low-power',
    stencil: false,
  });
  const isSmallScreen = window.matchMedia('(max-width: 900px)').matches;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSmallScreen ? 1.5 : 1.75));
  renderer.setSize(Math.max(canvas.clientWidth, 1), Math.max(canvas.clientHeight, 1), false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = !isSmallScreen;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x07100e, 0.028);

  const camera = new THREE.PerspectiveCamera(isSmallScreen ? 46 : 36, 1, 0.1, 140);
  camera.position.set(0, isSmallScreen ? 2.2 : 2.4, isSmallScreen ? 11.5 : 15);

  const world = new THREE.Group();
  scene.add(world);
  const materials = createMaterials();

  // Platform and dais.
  const platform = new THREE.Mesh(new THREE.CylinderGeometry(9, 9.8, 0.4, 128), materials.graphite);
  platform.position.y = -3.4;
  platform.receiveShadow = true;
  world.add(platform);

  const innerPlatform = new THREE.Mesh(new THREE.CylinderGeometry(6.4, 6.6, 0.08, 128), materials.emerald);
  innerPlatform.position.y = -3.16;
  innerPlatform.receiveShadow = true;
  world.add(innerPlatform);

  const floorRing = new THREE.Mesh(new THREE.TorusGeometry(6.5, 0.014, 8, 220), materials.glow);
  floorRing.rotation.x = Math.PI / 2;
  floorRing.position.y = -3.1;
  world.add(floorRing);

  const innerRing = new THREE.Mesh(new THREE.TorusGeometry(4.3, 0.01, 8, 180), materials.cyanGlow);
  innerRing.rotation.x = Math.PI / 2;
  innerRing.position.y = -3.12;
  innerRing.scale.z = 0.4;
  world.add(innerRing);

  const dais = new THREE.Mesh(new THREE.CylinderGeometry(2.8, 3.0, 0.55, 96), materials.brushed);
  dais.position.y = -2.95;
  dais.receiveShadow = true;
  world.add(dais);

  const daisTop = new THREE.Mesh(new THREE.CylinderGeometry(2.55, 2.55, 0.06, 96), materials.emerald);
  daisTop.position.y = -2.64;
  world.add(daisTop);

  // Portal and hanging membrane.
  const portal = new THREE.Group();
  portal.position.set(0, 0, -7.2);
  world.add(portal);

  const columnMaterial = materials.darkMetal;
  for (const side of [-1, 1]) {
    const column = new THREE.Mesh(new THREE.BoxGeometry(0.42, 7.6, 0.62), columnMaterial);
    column.position.set(side * 5.6, 0.1, 0);
    column.castShadow = true;
    column.receiveShadow = true;
    portal.add(column);

    const seam = new THREE.Mesh(new THREE.BoxGeometry(0.035, 6.4, 0.05), materials.glow);
    seam.position.set(side * 5.6, 0.4, 0.33);
    portal.add(seam);
  }

  const header = new THREE.Mesh(new THREE.TorusGeometry(4.7, 0.09, 10, 140, Math.PI), materials.brushed);
  header.position.set(0, 3.4, 0);
  header.scale.set(1, 1.25, 1);
  portal.add(header);

  const headerGlow = new THREE.Mesh(new THREE.TorusGeometry(4.35, 0.025, 8, 140, Math.PI), materials.glow);
  headerGlow.position.set(0, 3.4, -0.05);
  headerGlow.scale.set(1, 1.25, 1);
  portal.add(headerGlow);

  const membraneMaterial = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uFocus: { value: 0 },
      uColor: { value: new THREE.Color(0x2bdc91) },
    },
    vertexShader: membraneVertexShader,
    fragmentShader: membraneFragmentShader,
  });

  const membrane = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 9.4, 40, 52), membraneMaterial);
  membrane.position.set(0, 1.25, -0.35);
  portal.add(membrane);

  const core = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.52, 2),
    new THREE.MeshStandardMaterial({
      color: 0x1b6b4b,
      emissive: 0x2bdc91,
      emissiveIntensity: 2.4,
      metalness: 0.45,
      roughness: 0.18,
    }),
  );
  core.position.set(0, 1.15, -0.15);
  const coreGeometry = core.geometry as THREE.BufferGeometry;
  const corePosition = coreGeometry.getAttribute('position') as THREE.BufferAttribute;
  const coreBasePositions = new Float32Array(corePosition.array);
  portal.add(core);

  // Distant architecture.
  const architecture = new THREE.Group();
  world.add(architecture);

  const pillarRng = mulberry32(20270101);
  for (let i = 0; i < 18; i += 1) {
    const angle = (i / 18) * Math.PI * 2;
    const radius = 11 + i * 0.22 + pillarRng() * 1.4;
    const height = 3.2 + pillarRng() * 4.2;
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.14, height, 0.18), materials.darkMetal);
    pillar.position.set(Math.cos(angle) * radius, -3.4 + height / 2, Math.sin(angle) * radius - 1.5);
    pillar.rotation.y = -angle;
    pillar.castShadow = true;
    pillar.receiveShadow = true;
    architecture.add(pillar);

    if (i % 3 === 0) {
      const seam = new THREE.Mesh(new THREE.BoxGeometry(0.025, height * 0.7, 0.03), materials.glow);
      seam.position.set(pillar.position.x + 0.12, pillar.position.y, pillar.position.z + 0.12);
      seam.rotation.y = -angle;
      architecture.add(seam);
    }
  }

  for (let i = 0; i < 6; i += 1) {
    const panel = new THREE.Group();
    const slab = new THREE.Mesh(new THREE.BoxGeometry(3.4 + i * 0.5, 0.09, 1.4), materials.brushed);
    slab.castShadow = true;
    panel.add(slab);
    const edge = new THREE.Mesh(new THREE.BoxGeometry(3.5 + i * 0.5, 0.025, 0.04), i % 2 ? materials.glow : materials.cyanGlow);
    edge.position.set(0, 0.08, 0.72);
    panel.add(edge);
    panel.position.set(-8 + i * 3.4, 1.8 + (i % 3) * 1.8, -11 - (i % 2) * 2);
    panel.rotation.y = -0.4 + i * 0.22;
    panel.rotation.z = Math.sin(i) * 0.08;
    world.add(panel);
  }

  // Project artefacts: four distinct slates arranged in a receding arc.
  const artefacts = new THREE.Group();
  artefacts.position.set(0, -2.45, -9.8);
  world.add(artefacts);

  const artefactColors: Record<string, number> = {
    ternux: 0x4fd69b,
    adt: 0x6f9fb8,
    droidnux: 0x4fd69b,
    songjog: 0xd8b27a,
  };

  const artefactPositions: Record<string, { x: number; scale: number }> = {
    ternux: { x: -3.9, scale: 1.08 },
    adt: { x: -1.3, scale: 0.92 },
    droidnux: { x: 1.3, scale: 1.0 },
    songjog: { x: 3.9, scale: 0.96 },
  };

  const artefactMaterials: Record<string, THREE.MeshStandardMaterial> = {};

  for (const [id, position] of Object.entries(artefactPositions)) {
    const group = new THREE.Group();
    group.position.x = position.x;

    const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.16, 1.25), materials.darkMetal);
    plinth.position.y = 0;
    plinth.receiveShadow = true;
    group.add(plinth);

    const slate = new THREE.Mesh(new THREE.BoxGeometry(0.95, 3.4, 0.09), materials.graphite);
    slate.position.y = 1.95;
    slate.castShadow = true;
    group.add(slate);

    const accentMaterial = new THREE.MeshStandardMaterial({
      color: artefactColors[id],
      emissive: artefactColors[id],
      emissiveIntensity: 0.72,
      metalness: 0.5,
      roughness: 0.28,
    });
    artefactMaterials[id] = accentMaterial;

    const glyph = new THREE.Group();
    glyph.position.y = 3.55;

    if (id === 'ternux') {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.035, 8, 64), accentMaterial);
      glyph.add(ring);
    } else if (id === 'adt') {
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.62, 0.08), accentMaterial);
      glyph.add(box);
    } else if (id === 'droidnux') {
      const node = new THREE.Mesh(new THREE.IcosahedronGeometry(0.44, 1), accentMaterial);
      glyph.add(node);
    } else {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.03, 8, 64), accentMaterial);
      ring.rotation.z = Math.PI / 4;
      glyph.add(ring);
    }

    group.add(glyph);
    artefacts.add(group);
  }

  // Deterministic dust.
  const particleRng = mulberry32(771);
  const particleCount = isSmallScreen ? 180 : 420;
  const particles = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i += 1) {
    const radius = 9 + particleRng() * 18;
    const angle = particleRng() * Math.PI * 2;
    particles[i * 3] = Math.cos(angle) * radius;
    particles[i * 3 + 1] = -4 + particleRng() * 13;
    particles[i * 3 + 2] = -2 - particleRng() * 22;
  }
  const particleGeometry = new THREE.BufferGeometry();
  particleGeometry.setAttribute('position', new THREE.BufferAttribute(particles, 3));
  const particleMaterial = new THREE.PointsMaterial({
    color: 0x71cba6,
    size: isSmallScreen ? 0.055 : 0.04,
    transparent: true,
    opacity: 0.42,
    sizeAttenuation: true,
    depthWrite: false,
  });
  const points = new THREE.Points(particleGeometry, particleMaterial);
  world.add(points);

  // Lighting.
  const ambient = new THREE.AmbientLight(0x9ac9b3, 0.6);
  scene.add(ambient);

  const key = new THREE.DirectionalLight(0xd8fff0, 2.4);
  key.position.set(-6, 9, 9);
  if (renderer.shadowMap.enabled) {
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.left = -14;
    key.shadow.camera.right = 14;
    key.shadow.camera.top = 14;
    key.shadow.camera.bottom = -14;
    key.shadow.camera.near = 1;
    key.shadow.camera.far = 45;
    key.shadow.bias = -0.0008;
  }
  scene.add(key);

  const rim = new THREE.PointLight(0x20d78b, 75, 28, 2);
  rim.position.set(4, 2.5, -5);
  scene.add(rim);

  const fill = new THREE.PointLight(0x55bfff, 30, 22, 2);
  fill.position.set(-5, 3.5, -4);
  scene.add(fill);

  // Camera choreography.
  const motion = {
    scroll: 0,
    x: 0,
    y: isSmallScreen ? 2.2 : 2.4,
    z: isSmallScreen ? 11.5 : 15,
    targetX: 0,
    targetY: isSmallScreen ? 1.0 : 0.9,
    targetZ: -5.5,
  };

  const focus = {
    id: null as string | null,
    target: 0,
    strength: 0,
  };

  if (!reducedMotion) {
    const beats = isSmallScreen
      ? [
          { scroll: 0, x: 0, y: 2.2, z: 11.5, targetX: 0, targetY: 1.0, targetZ: -5 },
          { scroll: 0.34, x: 1.3, y: 2.0, z: 10.5, targetX: 0, targetY: 1.0, targetZ: -6 },
          { scroll: 0.68, x: -1.8, y: 1.9, z: 11.2, targetX: 0, targetY: 1.0, targetZ: -6.2 },
          { scroll: 1, x: 0, y: 2.2, z: 11.5, targetX: 0, targetY: 1.0, targetZ: -5 },
        ]
      : [
          { scroll: 0, x: 0, y: 2.4, z: 15, targetX: 0, targetY: 0.9, targetZ: -5.5 },
          { scroll: 0.18, x: 0.7, y: 2.1, z: 12.6, targetX: 0, targetY: 1.0, targetZ: -6.2 },
          { scroll: 0.4, x: -2.6, y: 1.8, z: 12, targetX: -0.4, targetY: 0.8, targetZ: -6.8 },
          { scroll: 0.62, x: 3.0, y: 1.6, z: 12.8, targetX: 0.7, targetY: 0.7, targetZ: -7 },
          { scroll: 0.82, x: 0.9, y: 2.1, z: 14, targetX: 0.2, targetY: 0.9, targetZ: -6 },
          { scroll: 1, x: 0, y: 2.4, z: 15, targetX: 0, targetY: 0.9, targetZ: -5.5 },
        ];

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: 'main',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.9,
      },
    });

    timeline.to(
      motion,
      {
        keyframes: beats.map((beat) => ({
          scroll: beat.scroll,
          x: beat.x,
          y: beat.y,
          z: beat.z,
          targetX: beat.targetX,
          targetY: beat.targetY,
          targetZ: beat.targetZ,
        })),
        duration: 1,
        ease: 'none',
      },
      0,
    );
  }

  function focusOffsetFor(projectId: string | null): ProjectFocus {
    if (!projectId) {
      return { x: 0, y: 0, z: 0, targetX: 0, targetY: 0, targetZ: 0 };
    }
    return PROJECT_FOCUS[projectId] ?? PROJECT_FOCUS.droidnux;
  }

  function updateCamera(dt: number) {
    const offset = focusOffsetFor(focus.id);
    const strength = focus.strength;
    camera.position.x += (motion.x + offset.x * strength - camera.position.x) * Math.min(1, dt * 5);
    camera.position.y += (motion.y + offset.y * strength - camera.position.y) * Math.min(1, dt * 5);
    camera.position.z += (motion.z + offset.z * strength - camera.position.z) * Math.min(1, dt * 5);
    camera.lookAt(
      motion.targetX + offset.targetX * strength,
      motion.targetY + offset.targetY * strength,
      motion.targetZ + offset.targetZ * strength,
    );
  }

  function updateEffects(seconds: number) {
    membraneMaterial.uniforms.uTime.value = seconds;
    membraneMaterial.uniforms.uScroll.value = motion.scroll;
    membraneMaterial.uniforms.uFocus.value = focus.strength;

    core.rotation.y = seconds * 0.22;
    core.rotation.x = Math.sin(seconds * 0.31) * 0.12;
    // Low-poly geometric morph: subtle radial breathing with deterministic vertex phase.
    for (let vertex = 0; vertex < corePosition.count; vertex += 1) {
      const offset = vertex * 3;
      const bx = coreBasePositions[offset];
      const by = coreBasePositions[offset + 1];
      const bz = coreBasePositions[offset + 2];
      const pulse = 1 + Math.sin(seconds * 1.05 + bx * 3.1 + by * 2.4 + bz * 1.7) * 0.105;
      corePosition.setXYZ(vertex, bx * pulse, by * pulse, bz * pulse);
    }
    corePosition.needsUpdate = true;
    coreGeometry.computeVertexNormals();

    floorRing.rotation.z = seconds * 0.006;
    innerRing.rotation.z = -seconds * 0.004;

    const children = artefacts.children;
    children.forEach((child, index) => {
      const group = child as THREE.Group;
      group.rotation.y = Math.sin(seconds * 0.28 + index) * 0.06;
      group.position.y = Math.sin(seconds * 0.5 + index * 1.2) * 0.06;
    });

    Object.entries(artefactMaterials).forEach(([id, material], index) => {
      const active = focus.id === id;
      material.emissiveIntensity = active ? 2.3 : 0.72 + Math.sin(seconds * 1.4 + index) * 0.08;
    });

    points.rotation.y = seconds * 0.008;
  }

  function tick(now: number) {
    if (destroyed) return;
    frame = requestAnimationFrame(tick);
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    if (paused || reducedMotion) {
      if (needsRender) {
        updateCamera(1 / 60);
        updateEffects(elapsed);
        renderer.render(scene, camera);
        needsRender = false;
      }
      return;
    }

    elapsed += dt;
    focus.strength += (focus.target - focus.strength) * Math.min(1, dt * 4);
    updateCamera(dt);
    updateEffects(elapsed);
    renderer.render(scene, camera);
    needsRender = false;
  }

  function start() {
    if (frame || destroyed) return;
    lastTime = performance.now();
    frame = requestAnimationFrame(tick);
  }

  function stop() {
    if (frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  }

  const resize = () => {
    const width = Math.max(canvas.clientWidth, 1);
    const height = Math.max(canvas.clientHeight, 1);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSmallScreen ? 1.5 : 1.75));
    renderer.setSize(width, height, false);
    if (paused || reducedMotion) {
      updateCamera(1 / 60);
      updateEffects(elapsed);
      renderer.render(scene, camera);
      needsRender = false;
    } else {
      needsRender = true;
    }
  };

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);

  const visibilityObserver = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame) start();
      if (!visible) stop();
    },
    { threshold: 0 },
  );
  visibilityObserver.observe(canvas);

  function onVisibilityChange() {
    if (document.hidden) {
      stop();
    } else if (visible) {
      start();
    }
  }

  document.addEventListener('visibilitychange', onVisibilityChange);

  function onContextLost(event: Event) {
    event.preventDefault();
    paused = true;
    canvas.closest('.world-layer')?.classList.add('webgl-unavailable');
  }

  canvas.addEventListener('webglcontextlost', onContextLost);

  ScrollTrigger.config({ ignoreMobileResize: true });

  if (!reducedMotion) {
    ScrollTrigger.update();
  } else {
    needsRender = true;
  }

  resize();
  updateCamera(1 / 60);
  updateEffects(0);
  renderer.render(scene, camera);
  needsRender = false;

  if (!reducedMotion && !paused) {
    start();
  }

  options.onReady();

  return {
    setMotionPaused(nextPaused: boolean) {
      paused = nextPaused;
      needsRender = true;
      if (paused) {
        stop();
      } else if (visible && !reducedMotion) {
        start();
      }
    },
    setFocusProject(projectId: string | null) {
      focus.id = projectId;
      focus.target = projectId ? 1 : 0;
      needsRender = true;
    },
    destroy() {
      destroyed = true;
      stop();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      world.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Points) {
          object.geometry.dispose();
          const material = object.material;
          if (Array.isArray(material)) material.forEach((entry) => entry.dispose());
          else material.dispose();
        }
      });
      renderer.dispose();
    },
  };
}