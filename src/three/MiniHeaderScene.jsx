import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import { ColoredUserGLB } from './ColoredUserGLB';

function GoldenHalo({ radius = 1.05, y = 0.05 }) {
  const ringRef = useRef(null);
  useFrame(({ clock }) => {
    if (!ringRef.current) return;
    const t = clock.getElapsedTime();
    ringRef.current.rotation.z = t * 0.4;
    ringRef.current.rotation.x = 0.55 + Math.sin(t * 0.5) * 0.2;
  });
  return (
    <mesh ref={ringRef} position={[0, y, 0]}>
      <torusGeometry args={[radius, 0.022, 10, 48]} />
      <meshBasicMaterial color="#F59E0B" transparent opacity={0.75} />
    </mesh>
  );
}

function FloatingOrbs() {
  const groupRef = useRef(null);
  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = clock.getElapsedTime() * 0.45;
  });
  return (
    <group ref={groupRef}>
      {[0, 2.1, 4.2].map((a, i) => (
        <mesh key={i} position={[Math.cos(a) * 1.1, Math.sin(a * 2) * 0.35 + 0.1, Math.sin(a) * 0.65]}>
          <sphereGeometry args={[0.09, 12, 12]} />
          <meshStandardMaterial color="#F59E0B" emissive="#F59E0B" emissiveIntensity={0.8} roughness={0.2} />
        </mesh>
      ))}
    </group>
  );
}

function MiniObject({ theme }) {
  const ref = useRef(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    ref.current.rotation.y = t * 0.38;
    ref.current.position.y = Math.sin(t * 1.3) * 0.07;
  });

  if (theme === 'seed') {
    return (
      <group ref={ref} position={[0, -0.05, 0]}>
        <Suspense fallback={null}>
          <ColoredUserGLB modelName="seed.glb" palette="seed" targetHeight={1.55} castShadow={false} />
        </Suspense>
        <GoldenHalo radius={0.95} y={0} />
      </group>
    );
  }
  if (theme === 'camp') {
    return (
      <group ref={ref} position={[0, -0.65, 0]}>
        <Suspense fallback={null}>
          <ColoredUserGLB modelName="camp-tent.glb" palette="camp" targetHeight={1.35} castShadow={false} />
        </Suspense>
        <FloatingOrbs />
      </group>
    );
  }
  if (theme === 'herbal') {
    return (
      <group ref={ref} position={[0, -0.7, 0]}>
        <Suspense fallback={null}>
          <ColoredUserGLB modelName="herbs.glb" palette="herbs" targetHeight={1.45} castShadow={false} />
        </Suspense>
        <FloatingOrbs />
      </group>
    );
  }
  if (theme === 'tree' || theme === 'canopy') {
    return (
      <group ref={ref} position={[0, -0.88, 0]}>
        <Suspense fallback={null}>
          <ColoredUserGLB modelName="tree.glb" palette="tree" targetHeight={1.82} castShadow={false} />
        </Suspense>
        <GoldenHalo radius={1.08} y={0.92} />
        <FloatingOrbs />
      </group>
    );
  }

  return (
    <group ref={ref}>
      {theme === 'heart' && (
        <>
          <mesh>
            <sphereGeometry args={[0.68, 24, 24]} />
            <meshPhysicalMaterial
              color="#E8622C"
              emissive="#F59E0B"
              emissiveIntensity={0.25}
              roughness={0.24}
              clearcoat={0.78}
            />
          </mesh>
          <GoldenHalo radius={0.98} y={0} />
          <FloatingOrbs />
        </>
      )}
      {theme === 'shield' && (
        <>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.78, 0.56, 0.2, 6]} />
            <meshStandardMaterial color="#F59E0B" roughness={0.28} metalness={0.35} />
          </mesh>
          <mesh position={[0, 0, 0.14]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.52, 0.38, 0.08, 6]} />
            <meshStandardMaterial color="#0F3D2E" roughness={0.45} metalness={0.15} />
          </mesh>
          <GoldenHalo radius={1.05} y={0} />
        </>
      )}
    </group>
  );
}

export default function MiniHeaderScene({ theme = 'tree' }) {
  return (
    <Canvas dpr={[1, 1.35]} camera={{ position: [0, 0.45, 3.6], fov: 40 }} className="h-full w-full">
      <Environment resolution={64} frames={1}>
        <Lightformer intensity={2.0} color="#FFD27D" position={[0, 3, 5]} scale={[10, 6, 1]} />
        <Lightformer intensity={1.0} color="#8CC7B8" position={[0, 8, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[12, 12, 1]} />
      </Environment>
      <hemisphereLight args={['#FFF2D2', '#2E6238', 0.9]} />
      <directionalLight position={[3, 4, 3]} intensity={1.3} color="#FFD27D" />
      <MiniObject theme={theme} />
    </Canvas>
  );
}
