import { Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import {
  createBarkTextures,
  createGrassTerrainTexture,
  createCanvasFabricTexture,
  createGlowSpriteTexture,
} from './proceduralTextures';
import { GLBModelSlot } from './GLBModelSlot';
import { ColoredUserGLB } from './ColoredUserGLB';

function smooth(value, min, max) {
  const x = Math.max(0, Math.min(1, (value - min) / (max - min)));
  return x * x * (3 - 2 * x);
}

function band(progress, start, peakStart, peakEnd, end) {
  if (progress < start || progress > end) return 0;
  if (progress < peakStart) return smooth(progress, start, peakStart);
  if (progress > peakEnd) return 1 - smooth(progress, peakEnd, end);
  return 1;
}

/** Smooth GLSL Atmospheric Sunrise Sky Dome */
function SkyDome({ progressRef }) {
  const matRef = useRef(null);
  const uniforms = useMemo(
    () => ({
      uTopColor: { value: new THREE.Color('#6FA8A0') },
      uMidColor: { value: new THREE.Color('#FBE3B5') },
      uHorizonColor: { value: new THREE.Color('#F5A623') },
      uSunGlow: { value: 0.55 },
    }),
    []
  );

  useFrame(() => {
    if (!matRef.current) return;
    const p = progressRef.current;
    matRef.current.uniforms.uSunGlow.value = 0.5 + smooth(p, 0.72, 1.0) * 0.35;
  });

  return (
    <mesh scale={[42, 42, 42]}>
      <sphereGeometry args={[1, 24, 16]} />
      <shaderMaterial
        ref={matRef}
        side={THREE.BackSide}
        depthWrite={false}
        uniforms={uniforms}
        vertexShader={`
          varying vec3 vWorldPos;
          void main() {
            vec4 wp = modelMatrix * vec4(position, 1.0);
            vWorldPos = wp.xyz;
            gl_Position = projectionMatrix * viewMatrix * wp;
          }
        `}
        fragmentShader={`
          uniform vec3 uTopColor;
          uniform vec3 uMidColor;
          uniform vec3 uHorizonColor;
          uniform float uSunGlow;
          varying vec3 vWorldPos;
          void main() {
            float h = normalize(vWorldPos).y;
            float lowMix = smoothstep(-0.15, 0.25, h);
            float highMix = smoothstep(0.18, 0.75, h);
            vec3 col = mix(uHorizonColor, uMidColor, lowMix);
            col = mix(col, uTopColor, highMix);
            vec3 sunDir = normalize(vec3(0.0, 0.22, -1.0));
            float sunDot = max(dot(normalize(vWorldPos), sunDir), 0.0);
            col += vec3(1.0, 0.85, 0.45) * pow(sunDot, 12.0) * uSunGlow;
            gl_FragColor = vec4(col, 1.0);
          }
        `}
      />
    </mesh>
  );
}

/** Smooth Organic Rolling Hills Terrain */
function RollingTerrain({ grassTex }) {
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(36, 26, 28, 20);
    g.rotateX(-Math.PI / 2);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const hill1 = Math.sin(x * 0.28 + 0.5) * Math.cos(z * 0.24) * 1.15;
      const hill2 = Math.sin(x * 0.14 - z * 0.18) * 1.5;
      const distanceLift = Math.max(0, -z - 3) * 0.16;
      const centerDip = Math.exp(-(x * x + z * z) * 0.16) * 0.45;
      pos.setY(i, hill1 * 0.45 + hill2 * 0.35 + distanceLift - 0.65 + centerDip);
    }
    g.computeVertexNormals();
    return g;
  }, []);

  return (
    <mesh geometry={geo} receiveShadow position={[0, -0.35, -3.5]}>
      <meshStandardMaterial
        map={grassTex}
        color="#6EA36E"
        roughness={0.92}
        metalness={0.02}
      />
    </mesh>
  );
}

/** Organic curved trunk + 5 branches using TubeGeometry + PBR Bark */
function OrganicTreeStructure({ barkMap, barkBump }) {
  const branchGeos = useMemo(() => {
    const trunk = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -0.15, 0),
      new THREE.Vector3(0.08, 0.7, 0.04),
      new THREE.Vector3(-0.05, 1.55, -0.02),
      new THREE.Vector3(0.02, 2.3, 0),
    ]);
    const b1 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.02, 1.55, 0),
      new THREE.Vector3(-0.55, 2.0, 0.25),
      new THREE.Vector3(-1.1, 2.35, 0.35),
    ]);
    const b2 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.02, 1.65, 0),
      new THREE.Vector3(0.6, 2.1, -0.15),
      new THREE.Vector3(1.18, 2.45, -0.25),
    ]);
    const b3 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.02, 1.85, 0),
      new THREE.Vector3(-0.25, 2.35, -0.58),
      new THREE.Vector3(-0.48, 2.7, -0.95),
    ]);
    const b4 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.03, 1.9, 0.02),
      new THREE.Vector3(0.32, 2.35, 0.62),
      new THREE.Vector3(0.55, 2.75, 0.92),
    ]);

    return [
      { geo: new THREE.TubeGeometry(trunk, 20, 0.24, 10, false), key: 'trunk' },
      { geo: new THREE.TubeGeometry(b1, 12, 0.095, 8, false), key: 'b1' },
      { geo: new THREE.TubeGeometry(b2, 12, 0.095, 8, false), key: 'b2' },
      { geo: new THREE.TubeGeometry(b3, 10, 0.075, 7, false), key: 'b3' },
      { geo: new THREE.TubeGeometry(b4, 10, 0.075, 7, false), key: 'b4' },
    ];
  }, []);

  return (
    <group>
      {branchGeos.map(({ geo, key }) => (
        <mesh key={key} geometry={geo} castShadow receiveShadow>
          <meshStandardMaterial
            map={barkMap}
            bumpMap={barkBump}
            bumpScale={0.08}
            roughness={0.94}
            metalness={0.02}
          />
        </mesh>
      ))}
    </group>
  );
}

/** Soft Glowing Fireflies / Golden Pollen Sprites */
function GoldenParticles({ count, progressRef, glowTex }) {
  const groupRef = useRef(null);
  const particles = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        angle: (i / count) * Math.PI * 2 + (i % 5) * 0.4,
        radius: 1.4 + ((i * 37) % 100) / 14,
        y: -0.2 + ((i * 53) % 100) / 18,
        speed: 0.35 + ((i * 19) % 10) * 0.05,
        phase: i * 1.1,
        scale: 0.16 + ((i * 13) % 6) * 0.03,
      })),
    [count]
  );

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    const p = progressRef.current;
    const donatePull = smooth(p, 0.85, 1.0);
    const children = groupRef.current.children;

    for (let i = 0; i < children.length; i++) {
      const s = particles[i];
      const sprite = children[i];
      const r = THREE.MathUtils.lerp(s.radius, 1.2 + (i % 4) * 0.35, donatePull * 0.55);
      sprite.position.set(
        Math.cos(s.angle + t * s.speed * 0.18) * r,
        s.y + Math.sin(t * s.speed + s.phase) * 0.38 + donatePull * 0.7,
        Math.sin(s.angle + t * s.speed * 0.18) * r * 0.55 - 0.8
      );
      const pulse = 0.75 + Math.sin(t * 2.1 + s.phase) * 0.3;
      sprite.scale.setScalar(s.scale * pulse);
    }
  });

  return (
    <group ref={groupRef}>
      {particles.map((_, i) => (
        <sprite key={i}>
          <spriteMaterial
            map={glowTex}
            transparent
            opacity={0.85}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </sprite>
      ))}
    </group>
  );
}

/** Smoothly shaded Instanced Leaf Canopy */
function InstancedFoliage({ count, progressRef }) {
  const meshRef = useRef(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const color = useMemo(() => new THREE.Color(), []);

  const leaves = useMemo(() => {
    const palette = ['#1D4E31', '#2D6A3E', '#3D834B', '#549E5A', '#73B86C'];
    return Array.from({ length: count }, (_, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 0.95 + ((i * 29) % 100) / 115;
      return {
        x: Math.sin(phi) * Math.cos(theta) * r * 1.55,
        y: 2.55 + Math.cos(phi) * r * 0.85,
        z: Math.sin(phi) * Math.sin(theta) * r * 1.25,
        size: 0.28 + ((i * 17) % 10) * 0.032,
        phase: i * 0.5,
        colorHex: palette[i % palette.length],
      };
    });
  }, [count]);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime();
    const bloom = smooth(progressRef.current, 0.64, 0.86);
    for (let i = 0; i < count; i++) {
      const l = leaves[i];
      const sway = Math.sin(t * 0.9 + l.phase) * 0.045;
      dummy.position.set(l.x + sway, l.y * (0.65 + bloom * 0.35), l.z);
      dummy.rotation.set(l.phase * 0.4, t * 0.08 + l.phase, l.phase * 0.3);
      dummy.scale.set(
        Math.max(0.001, l.size * bloom * 1.25),
        Math.max(0.001, l.size * bloom * 0.78),
        Math.max(0.001, l.size * bloom * 1.1)
      );
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
      color.set(l.colorHex);
      meshRef.current.setColorAt(i, color);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
    if (meshRef.current.instanceColor) meshRef.current.instanceColor.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]} castShadow>
      <sphereGeometry args={[1, 8, 6]} />
      <meshStandardMaterial roughness={0.68} metalness={0.04} />
    </instancedMesh>
  );
}

function FlappingBird({ position, scale = 1, speed = 1, phase = 0 }) {
  const rootRef = useRef(null);
  const leftWingRef = useRef(null);
  const rightWingRef = useRef(null);

  const wingGeo = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, 0.03);
    s.bezierCurveTo(0.14, 0.08, 0.28, 0.06, 0.42, -0.02);
    s.bezierCurveTo(0.32, -0.05, 0.16, -0.06, 0, -0.04);
    s.closePath();
    const g = new THREE.ShapeGeometry(s, 10);
    g.rotateX(-Math.PI / 2);
    return g;
  }, []);

  useEffect(() => () => wingGeo.dispose(), [wingGeo]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const flap = Math.sin(t * 5.2 * speed + phase);
    const glide = Math.sin(t * 0.7 + phase);
    // Natural asymmetric flap-and-glide arc
    const wingAngle = flap * (glide > 0.35 ? 0.14 : 0.48);

    if (leftWingRef.current) leftWingRef.current.rotation.z = -wingAngle;
    if (rightWingRef.current) rightWingRef.current.rotation.z = wingAngle;
    if (rootRef.current) {
      rootRef.current.position.y = position[1] + Math.sin(t * 1.4 + phase) * 0.09;
      rootRef.current.rotation.z = Math.sin(t * 0.6 + phase) * 0.08;
    }
  });

  return (
    <group ref={rootRef} position={position} scale={scale} rotation={[0.08, 0.35, 0]}>
      {/* Streamlined tapered bird body */}
      <mesh rotation={[Math.PI / 2, 0, 0]} scale={[0.055, 0.18, 0.045]}>
        <sphereGeometry args={[1, 8, 6]} />
        <meshStandardMaterial color="#1C332A" roughness={0.7} />
      </mesh>
      {/* Left wing (pivots from shoulder) */}
      <group ref={leftWingRef} position={[-0.02, 0.01, 0]} scale={[-1, 1, 1]}>
        <mesh geometry={wingGeo}>
          <meshStandardMaterial color="#213B31" roughness={0.75} side={THREE.DoubleSide} />
        </mesh>
      </group>
      {/* Right wing */}
      <group ref={rightWingRef} position={[0.02, 0.01, 0]}>
        <mesh geometry={wingGeo}>
          <meshStandardMaterial color="#213B31" roughness={0.75} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </group>
  );
}

function Birds() {
  const groupRef = useRef(null);
  const flock = useMemo(
    () => [
      { pos: [-1.15, 0.25, -0.3], scale: 0.72, speed: 1.05, phase: 0.0 },
      { pos: [-0.25, 0.08, 0.0], scale: 0.85, speed: 0.94, phase: 1.4 },
      { pos: [0.55, 0.32, -0.6], scale: 0.62, speed: 1.12, phase: 2.7 },
      { pos: [1.35, -0.05, -0.9], scale: 0.56, speed: 0.98, phase: 4.1 },
      { pos: [-1.85, 0.42, -1.2], scale: 0.48, speed: 1.08, phase: 5.2 },
    ],
    []
  );

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.position.x = Math.sin(t * 0.14) * 4.4;
    groupRef.current.position.y = 3.15 + Math.sin(t * 0.35) * 0.22;
    groupRef.current.rotation.y = Math.cos(t * 0.14) * 0.35;
  });

  return (
    <group ref={groupRef} position={[0, 3.15, -5.8]}>
      {flock.map((b, i) => (
        <FlappingBird key={i} position={b.pos} scale={b.scale} speed={b.speed} phase={b.phase} />
      ))}
    </group>
  );
}

function StoryWorld({ progressRef, isMobile }) {
  const seedRef = useRef(null);
  const haloRef = useRef(null);
  const sproutRef = useRef(null);
  const treeRef = useRef(null);
  const rootsRef = useRef(null);
  const campRef = useRef(null);
  const awarenessRef = useRef(null);
  const heartRef = useRef(null);
  const womenRef = useRef(null);
  const herbalRef = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });
  const pointerTarget = useRef({ x: 0, y: 0 });

  const textures = useMemo(() => {
    const bark = createBarkTextures();
    return {
      barkMap: bark.map,
      barkBump: bark.bumpMap,
      grassTex: createGrassTerrainTexture(),
      canvasTex: createCanvasFabricTexture(),
      glowTex: createGlowSpriteTexture(),
    };
  }, []);

  useEffect(() => {
    const onMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      textures.barkMap.dispose();
      textures.barkBump.dispose();
      textures.grassTex.dispose();
      textures.canvasTex.dispose();
      textures.glowTex.dispose();
    };
  }, [textures]);

  useFrame(({ camera, clock }) => {
    const p = progressRef.current;
    const t = clock.getElapsedTime();

    pointerTarget.current.x = THREE.MathUtils.lerp(pointerTarget.current.x, mouse.current.x * 0.8, 0.055);
    pointerTarget.current.y = THREE.MathUtils.lerp(pointerTarget.current.y, mouse.current.y * 0.4, 0.055);

    const heroShiftX = isMobile ? 0 : (1 - smooth(p, 0, 0.14)) * -1.45;
    const targetZ = THREE.MathUtils.lerp(7.2, 5.7, smooth(p, 0, 0.45)) + smooth(p, 0.72, 1.0) * 2.4;
    const targetY = 1.4 + Math.sin(p * Math.PI) * 0.5 + smooth(p, 0.75, 1.0) * 0.9;

    camera.position.x = THREE.MathUtils.lerp(
      camera.position.x,
      heroShiftX + pointerTarget.current.x + Math.sin(p * Math.PI * 2) * 0.5,
      0.055
    );
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY + pointerTarget.current.y, 0.055);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.055);
    camera.lookAt(heroShiftX * 0.52, 1.05 + smooth(p, 0.65, 1.0) * 0.75, 0);

    // 1. HERO -> ABOUT -> VISION (p: 0.00 -> 0.28): seed.glb (NO goofy stick sprout!)
    if (seedRef.current) {
      const fall = smooth(p, 0.08, 0.2);
      const vis = 1 - smooth(p, 0.22, 0.3);
      seedRef.current.visible = vis > 0.02;
      seedRef.current.position.y = THREE.MathUtils.lerp(1.45 + Math.sin(t * 1.6) * 0.12, 0.35, fall);
      seedRef.current.scale.setScalar(Math.max(0.001, vis * (1 + Math.sin(t * 2.2) * 0.04)));
      seedRef.current.rotation.y = t * 0.55;
    }

    if (haloRef.current) {
      const fall = smooth(p, 0.08, 0.2);
      const vis = 1 - smooth(p, 0.2, 0.28);
      haloRef.current.visible = vis > 0.02;
      haloRef.current.position.y = THREE.MathUtils.lerp(1.45 + Math.sin(t * 1.6) * 0.12, 0.35, fall);
      haloRef.current.rotation.z = t * 0.45;
      haloRef.current.rotation.x = Math.sin(t * 0.45) * 0.35 + 0.55;
      haloRef.current.scale.setScalar(Math.max(0.001, vis));
    }

    // Permanently hide all old primitive placeholders (roots, sprout, umbrella/capsules)
    if (rootsRef.current) rootsRef.current.visible = false;
    if (sproutRef.current) sproutRef.current.visible = false;
    if (womenRef.current) womenRef.current.visible = false;

    // 2. HEALTH CAMPS (p: 0.26 -> 0.44): camp-tent.glb
    if (campRef.current) {
      const vis = band(p, 0.25, 0.3, 0.39, 0.45);
      campRef.current.visible = vis > 0.02;
      campRef.current.scale.setScalar(Math.max(0.001, vis));
      campRef.current.position.y = 0;
      campRef.current.rotation.y = -0.22 + Math.sin(t * 0.35) * 0.06;
    }

    // 3. HEALTH AWARENESS & WOMEN/CHILD (p: 0.40 -> 0.56): glowing heart + soft orbs
    if (awarenessRef.current) {
      const vis = band(p, 0.4, 0.45, 0.5, 0.56);
      awarenessRef.current.visible = vis > 0.02;
      awarenessRef.current.scale.setScalar(Math.max(0.001, vis));
      awarenessRef.current.rotation.y = t * 0.28;
    }
    if (heartRef.current) {
      heartRef.current.scale.setScalar(1 + Math.abs(Math.sin(t * 2.6)) * 0.13);
    }

    // 4. AYURVEDIC / HERBAL (p: 0.50 -> 0.67): herbs.glb
    if (herbalRef.current) {
      const vis = band(p, 0.5, 0.55, 0.62, 0.67);
      herbalRef.current.visible = vis > 0.02;
      herbalRef.current.scale.setScalar(Math.max(0.001, vis));
      herbalRef.current.position.y = 0;
      herbalRef.current.rotation.y = t * 0.28;
    }

    // 5. PLANTATION -> CAMPAIGNS -> TRANSPARENCY -> DONATE (p: 0.62 -> 1.00): tree.glb
    if (treeRef.current) {
      const tGrow = smooth(p, 0.62, 0.72);
      treeRef.current.visible = tGrow > 0.02;
      treeRef.current.scale.setScalar(Math.max(0.001, tGrow));
      treeRef.current.position.y = 0;
      treeRef.current.rotation.y = Math.sin(t * 0.22) * 0.08;
    }
  });

  return (
    <>
      <fog attach="fog" args={['#F5DFB8', 11, 29]} />

      {/* Local GPU Sunrise Environment IBL (zero CDN fetch, zero lag!) */}
      <Environment resolution={isMobile ? 64 : 128} frames={1}>
        <Lightformer intensity={2.2} color="#FFD27D" position={[0, 4, -8]} scale={[14, 6, 1]} />
        <Lightformer intensity={1.1} color="#8CC7B8" position={[0, 10, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[20, 20, 1]} />
        <Lightformer intensity={0.8} color="#4C7A4E" position={[0, -5, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[20, 20, 1]} />
      </Environment>

      <hemisphereLight args={['#FFF2D2', '#2E6238', 0.95]} />
      <directionalLight
        position={[5, 8, 6]}
        intensity={1.7}
        color="#FFD68E"
        castShadow={!isMobile}
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
      />
      <pointLight position={[0, 2.1, 1.5]} intensity={1.0} color="#F59E0B" distance={8} />

      <SkyDome progressRef={progressRef} />
      <RollingTerrain grassTex={textures.grassTex} />

      {/* 1. HERO: Split user seed.glb */}
      <group ref={seedRef} position={[0, 1.55, 0]}>
        <Suspense
          fallback={
            <mesh castShadow>
              <sphereGeometry args={[0.38, 24, 24]} />
              <meshPhysicalMaterial color="#F59E0B" emissive="#F59E0B" emissiveIntensity={0.95} />
            </mesh>
          }
        >
          <ColoredUserGLB modelName="seed.glb" palette="seed" targetHeight={1.15} castShadow={!isMobile} />
        </Suspense>
      </group>
      <mesh ref={haloRef} position={[0, 1.55, 0]}>
        <torusGeometry args={[0.92, 0.024, 12, 64]} />
        <meshBasicMaterial color="#FDE68A" transparent opacity={0.8} />
      </mesh>

      {/* Roots */}
      <group ref={rootsRef} position={[0, -0.1, 0]}>
        {[-0.95, -0.45, 0, 0.45, 0.95].map((ang, i) => (
          <mesh key={i} position={[Math.sin(ang) * 0.52, -0.25, Math.cos(ang) * 0.16]} rotation={[0, 0, ang * 1.15]}>
            <cylinderGeometry args={[0.045, 0.012, 1.15, 8]} />
            <meshStandardMaterial map={textures.barkMap} roughness={0.95} />
          </mesh>
        ))}
      </group>

      {/* Sprout */}
      <group ref={sproutRef} position={[0, -0.05, 0]}>
        <mesh position={[0, 0.65, 0]} castShadow>
          <cylinderGeometry args={[0.048, 0.08, 1.45, 10]} />
          <meshStandardMaterial color="#3E8248" roughness={0.75} />
        </mesh>
        <mesh position={[-0.48, 1.18, 0]} rotation={[0.15, 0.2, 0.85]} scale={[1, 0.16, 0.58]} castShadow>
          <sphereGeometry args={[0.58, 16, 12]} />
          <meshStandardMaterial color="#67B26F" roughness={0.62} />
        </mesh>
        <mesh position={[0.48, 1.32, 0]} rotation={[-0.1, -0.2, -0.82]} scale={[1, 0.16, 0.58]} castShadow>
          <sphereGeometry args={[0.62, 16, 12]} />
          <meshStandardMaterial color="#4C9A5B" roughness={0.62} />
        </mesh>
      </group>

      {/* 4. HEALTH CAMPS: Split user camp-tent.glb */}
      <group ref={campRef} position={[0, 0, 0]}>
        <Suspense
          fallback={
            <mesh position={[0, 0.72, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
              <coneGeometry args={[1.4, 1.45, 4]} />
              <meshStandardMaterial map={textures.canvasTex} roughness={0.9} />
            </mesh>
          }
        >
          <ColoredUserGLB modelName="camp-tent.glb" palette="camp" targetHeight={1.85} castShadow={!isMobile} />
        </Suspense>
      </group>

      {/* Health Awareness */}
      <group ref={awarenessRef} position={[0, 1.15, 0]}>
        <mesh ref={heartRef} castShadow>
          <sphereGeometry args={[0.58, 24, 24]} />
          <meshPhysicalMaterial
            color="#E8622C"
            emissive="#F59E0B"
            emissiveIntensity={0.22}
            roughness={0.28}
            clearcoat={0.7}
          />
        </mesh>
        {[0, 2.1, 4.2].map((a, idx) => (
          <mesh key={idx} position={[Math.cos(a) * 1.45, Math.sin(a) * 0.45, Math.sin(a) * 0.88]}>
            <sphereGeometry args={[0.25, 16, 16]} />
            <meshPhysicalMaterial
              color={idx === 1 ? '#F59E0B' : '#FFF8EC'}
              roughness={0.2}
              clearcoat={0.8}
            />
          </mesh>
        ))}
      </group>

      {/* Women & Child Canopy */}
      <group ref={womenRef} position={[0, 0, 0]}>
        <mesh position={[-0.32, 0.52, 0]} castShadow>
          <capsuleGeometry args={[0.21, 0.54, 8, 16]} />
          <meshStandardMaterial color="#E8622C" roughness={0.75} />
        </mesh>
        <mesh position={[0.28, 0.36, 0.15]} castShadow>
          <capsuleGeometry args={[0.14, 0.35, 8, 16]} />
          <meshStandardMaterial color="#F59E0B" roughness={0.75} />
        </mesh>
        <mesh position={[0, 1.55, 0]} castShadow>
          <sphereGeometry args={[1.45, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
          <meshStandardMaterial color="#3F8A50" roughness={0.78} side={THREE.DoubleSide} />
        </mesh>
      </group>

      {/* 7. AYURVEDIC / HERBAL: Split user herbs.glb */}
      <group ref={herbalRef} position={[0, 0.1, 0]}>
        <Suspense
          fallback={
            <mesh position={[0, 0.28, 0]} castShadow>
              <cylinderGeometry args={[0.52, 0.34, 0.5, 20]} />
              <meshStandardMaterial color="#58665E" roughness={0.82} />
            </mesh>
          }
        >
          <ColoredUserGLB modelName="herbs.glb" palette="herbs" targetHeight={2.05} castShadow={!isMobile} />
        </Suspense>
      </group>

      {/* 8. PLANTATION & DONATE: Split user tree.glb */}
      <group ref={treeRef}>
        <Suspense fallback={<OrganicTreeStructure barkMap={textures.barkMap} barkBump={textures.barkBump} />}>
          <ColoredUserGLB modelName="tree.glb" palette="tree" targetHeight={3.65} castShadow={!isMobile} />
        </Suspense>
      </group>

      <GoldenParticles count={isMobile ? 14 : 24} progressRef={progressRef} glowTex={textures.glowTex} />
    </>
  );
}

export default function SeedStoryScene({ progressRef, isMobile }) {
  return (
    <Canvas
      shadows={false}
      dpr={isMobile ? [1, 1.1] : [1, 1.25]}
      camera={{ position: [0, 1.5, 7.2], fov: 42 }}
      gl={{
        antialias: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.08,
      }}
      className="h-full w-full"
    >
      <StoryWorld progressRef={progressRef} isMobile={isMobile} />
    </Canvas>
  );
}
