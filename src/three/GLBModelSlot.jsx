import { Suspense, useEffect, useState } from 'react';
import { useGLTF } from '@react-three/drei';

// Set to true only after placing Draco-compressed .glb files inside public/models/
const ENABLE_EXTERNAL_MODELS = false;

function LoadedGLB({ url, scale = 1, position = [0, 0, 0], rotation = [0, 0, 0] }) {
  const { scene } = useGLTF(url);
  return <primitive object={scene} scale={scale} position={position} rotation={rotation} />;
}

/**
 * Drop-in .glb model loader with automatic fallback to procedural geometry.
 * When you place tree.glb / camp-tent.glb / herbs.glb / seed.glb in public/models/,
 * toggle ENABLE_EXTERNAL_MODELS = true to load them with Draco compression automatically.
 */
export function GLBModelSlot({
  modelName,
  scale = 1,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  fallback,
}) {
  const [exists, setExists] = useState(false);
  const url = `/models/${modelName}`;

  useEffect(() => {
    if (!ENABLE_EXTERNAL_MODELS) return;
    let active = true;
    fetch(url, { method: 'HEAD' })
      .then((res) => {
        if (active && res.ok) setExists(true);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [url]);

  if (!ENABLE_EXTERNAL_MODELS || !exists) {
    return fallback;
  }

  return (
    <Suspense fallback={fallback}>
      <LoadedGLB url={url} scale={scale} position={position} rotation={rotation} />
    </Suspense>
  );
}
