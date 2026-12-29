import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { ColoredUserGLB } from './ColoredUserGLB';

function MiniObject({ theme }) {
  const ref = useRef(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    ref.current.rotation.y = t * 0.4;
    ref.current.position.y = Math.sin(t * 1.3) * 0.08;
  });

  if (theme === 'seed') {
    return (
      <group ref={ref} position={[0, -0.05, 0]}>
        <Suspense fallback={null}>
          <ColoredUserGLB modelName="seed.glb" palette="seed" targetHeight={1.55} castShadow={false} />
        </Suspense>
      </group>
    );
  }
  if (theme === 'camp') {
    return (
      <group ref={ref} position={[0, -0.65, 0]}>
        <Suspense fallback={null}>
          <ColoredUserGLB modelName="camp-tent.glb" palette="camp" targetHeight={1.35} castShadow={false} />
        </Suspense>
      </group>
    );
  }
  if (theme === 'herbal') {
    return (
      <group ref={ref} position={[0, -0.7, 0]}>
        <Suspense fallback={null}>
          <ColoredUserGLB modelName="herbs.glb" palette="herbs" targetHeight={1.45} castShadow={false} />
        </Suspense>
      </group>
    );
  }
  if (theme === 'tree') {
    return (
      <group ref={ref} position={[0, -0.9, 0]}>
        <Suspense fallback={null}>
          <ColoredUserGLB modelName="tree.glb" palette="tree" targetHeight={1.85} castShadow={false} />
        </Suspense>
      </group>
    );
  }

  return (
    <group ref={ref}>
      {theme === 'heart' && (
        <mesh>
          <sphereGeometry args={[0.78, 24, 24]} />
          <meshPhysicalMaterial color="#E8622C" roughness={0.28} clearcoat={0.7} />
        </mesh>
      )}
      {theme === 'canopy' && (
        <mesh position={[0, -0.15, 0]}>
          <sphereGeometry args={[1.1, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
          <meshStandardMaterial color="#4C9A5B" roughness={0.75} side={THREE.DoubleSide} />
        </mesh>
      )}
      {theme === 'shield' && (
        <mesh>
          <cylinderGeometry args={[0.82, 0.52, 0.28, 6]} />
          <meshStandardMaterial color="#F59E0B" roughness={0.35} metalness={0.25} />
        </mesh>
      )}
    </group>
  );
}

export default function MiniHeaderScene({ theme = 'tree' }) {
  return (
    <Canvas dpr={[1, 1.4]} camera={{ position: [0, 0.45, 3.6], fov: 40 }} className="h-full w-full">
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
