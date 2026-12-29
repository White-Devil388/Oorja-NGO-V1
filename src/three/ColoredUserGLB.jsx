import { useEffect, useMemo } from 'react';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

function paintGeometry(geo, globalBox, size, center, palette) {
  const pos = geo.attributes.position;
  const norm = geo.attributes.normal;
  const count = pos.count;
  const colors = new Float32Array(count * 3);
  const minY = globalBox.min.y;
  const spanY = Math.max(0.0001, size.y);
  const temp = new THREE.Color();

  // Palettes tailored to each of the 4 Beej se Oorja models
  const cDarkBark = new THREE.Color('#3B261A');
  const cEarth = new THREE.Color('#5E422E');
  const cForest = new THREE.Color('#1B5E38');
  const cLeaf = new THREE.Color('#4C9A5B');
  const cSunLeaf = new THREE.Color('#86C96E');
  const cGold = new THREE.Color('#F59E0B');
  const cGoldBright = new THREE.Color('#FFE082');
  const cAmber = new THREE.Color('#C46B0C');
  const cCream = new THREE.Color('#FFF4DF');
  const cCreamShade = new THREE.Color('#DFCDAE');
  const cSaffron = new THREE.Color('#E8622C');
  const cStone = new THREE.Color('#66736C');
  const cStoneLight = new THREE.Color('#8E9B94');

  for (let i = 0; i < count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const nx = norm ? norm.getX(i) : 0;
    const ny = norm ? norm.getY(i) : 0.5;
    const nz = norm ? norm.getZ(i) : 0;

    const h = Math.max(0, Math.min(1, (y - minY) / spanY));
    const dx = Math.abs(x - center.x) / Math.max(0.0001, size.x * 0.5);
    const radial = Math.sqrt((x - center.x) ** 2 + (z - center.z) ** 2);

    if (palette === 'seed') {
      // Rich glowing marigold amber teardrop
      temp.copy(cAmber).lerp(cGold, Math.min(1, h * 1.25));
      if (h > 0.55 || ny > 0.45) {
        temp.lerp(cGoldBright, Math.min(0.65, Math.max(0, (h - 0.35) * 0.9)));
      }
      const ao = 0.8 + ny * 0.22;
      temp.multiplyScalar(Math.max(0.68, Math.min(1.18, ao)));
    } else if (palette === 'camp') {
      // Cream canvas canopy tent with forest-green base trim & saffron front cross hint
      if (h < 0.22) {
        temp.copy(cForest).lerp(cLeaf, h / 0.22);
      } else if (h > 0.42 && h < 0.72 && dx < 0.18 && nz > 0.45) {
        temp.copy(cSaffron);
      } else {
        temp.copy(cCreamShade).lerp(cCream, Math.min(1, 0.3 + h * 0.75));
      }
      const ao = 0.76 + ny * 0.2 + Math.abs(nx) * 0.05;
      temp.multiplyScalar(Math.max(0.62, Math.min(1.08, ao)));
    } else if (palette === 'herbs') {
      // Stone mortar/pestle near center/low + vibrant Tulsi/Neem/Aloe greens above
      if (h < 0.42 && radial < size.x * 0.32) {
        temp.copy(cStone).lerp(cStoneLight, Math.min(1, h * 1.6));
      } else if (h < 0.25) {
        temp.copy(cEarth).lerp(cForest, h / 0.25);
      } else {
        temp.copy(cForest).lerp(cLeaf, Math.min(1, (h - 0.2) * 1.1));
        if (h > 0.65) temp.lerp(cSunLeaf, (h - 0.65) / 0.35);
      }
      const ao = 0.74 + ny * 0.24;
      temp.multiplyScalar(Math.max(0.58, Math.min(1.12, ao)));
    } else {
      // Tree: earth/bark trunk -> lush forest/leaf canopy -> warm sunrise tips
      if (h < 0.3) {
        temp.copy(cDarkBark).lerp(cEarth, h / 0.3);
      } else if (h < 0.56) {
        temp.copy(cEarth).lerp(cForest, (h - 0.3) / 0.26);
      } else if (h < 0.84) {
        temp.copy(cForest).lerp(cLeaf, (h - 0.56) / 0.28);
      } else {
        temp.copy(cLeaf).lerp(cSunLeaf, (h - 0.84) / 0.16);
      }
      if (ny > 0.32 && h > 0.52) {
        temp.lerp(cGold, Math.min(0.4, (ny - 0.32) * (h - 0.52) * 1.1));
      }
      const ao = 0.72 + Math.max(-0.16, ny * 0.25) + Math.min(0.12, radial * 0.14);
      temp.multiplyScalar(Math.max(0.55, Math.min(1.12, ao)));
    }

    colors[i * 3] = temp.r;
    colors[i * 3 + 1] = temp.g;
    colors[i * 3 + 2] = temp.b;
  }

  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
}

export function ColoredUserGLB({
  modelName = 'tree.glb',
  palette = 'tree',
  targetHeight = 3.2,
  castShadow = true,
}) {
  const url = `/models/${modelName}`;
  const { scene } = useGLTF(url);

  const coloredMeshes = useMemo(() => {
    const items = [];
    const globalBox = new THREE.Box3().setFromObject(scene);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    globalBox.getSize(size);
    globalBox.getCenter(center);

    const scale = size.y > 0.0001 ? targetHeight / size.y : 1;
    const baseY = palette === 'seed' ? center.y : globalBox.min.y;

    scene.traverse((child) => {
      if (!child.isMesh || !child.geometry) return;
      const geo = child.geometry.clone();
      geo.computeBoundingBox();
      if (!geo.attributes.normal) {
        geo.computeVertexNormals();
      }
      paintGeometry(geo, globalBox, size, center, palette);
      items.push({ geo, key: child.uuid });
    });

    return {
      items,
      scale,
      offset: [-center.x * scale, -baseY * scale, -center.z * scale],
    };
  }, [scene, targetHeight, palette]);

  useEffect(() => {
    return () => {
      coloredMeshes.items.forEach(({ geo }) => geo.dispose());
    };
  }, [coloredMeshes]);

  return (
    <group position={coloredMeshes.offset} scale={coloredMeshes.scale}>
      {coloredMeshes.items.map(({ geo, key }) => (
        <mesh key={key} geometry={geo} castShadow={castShadow} receiveShadow>
          {palette === 'seed' ? (
            <meshPhysicalMaterial
              vertexColors
              emissive="#F59E0B"
              emissiveIntensity={0.45}
              roughness={0.22}
              metalness={0.08}
              clearcoat={0.85}
              clearcoatRoughness={0.18}
            />
          ) : (
            <meshStandardMaterial
              vertexColors
              roughness={palette === 'camp' ? 0.85 : 0.65}
              metalness={0.04}
            />
          )}
        </mesh>
      ))}
    </group>
  );
}

useGLTF.preload('/models/seed.glb');
useGLTF.preload('/models/tree.glb');
useGLTF.preload('/models/camp-tent.glb');
useGLTF.preload('/models/herbs.glb');
