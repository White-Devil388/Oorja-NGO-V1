import * as THREE from 'three';

function createCanvas(size = 256) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  return canvas;
}

// Deterministic pseudo-random helper (zero striping / grid artifacts)
function rand(seed) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export function createBarkTextures() {
  const size = 256;
  const colorCanvas = createCanvas(size);
  const bumpCanvas = createCanvas(size);
  const cCtx = colorCanvas.getContext('2d');
  const bCtx = bumpCanvas.getContext('2d');

  cCtx.fillStyle = '#4A372B';
  cCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  for (let i = 0; i < 420; i++) {
    const x = rand(i + 1) * size;
    const w = 1 + rand(i + 500) * 4;
    const shade = i % 3 === 0 ? '#38281E' : i % 3 === 1 ? '#5D4636' : '#6A5240';
    cCtx.fillStyle = shade;
    cCtx.globalAlpha = 0.48;
    cCtx.fillRect(x, 0, w, size);

    const bVal = i % 2 === 0 ? '#444444' : '#BBBBBB';
    bCtx.fillStyle = bVal;
    bCtx.globalAlpha = 0.35;
    bCtx.fillRect(x, 0, w, size);
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(2, 4);
  map.colorSpace = THREE.SRGBColorSpace;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(2, 4);

  return { map, bumpMap };
}

export function createGrassTerrainTexture() {
  const size = 256;
  const canvas = createCanvas(size);
  const ctx = canvas.getContext('2d');

  // Smooth lush base gradient
  ctx.fillStyle = '#3F7D4A';
  ctx.fillRect(0, 0, size, size);

  // Truly scattered soft organic meadow patches (zero scanline stripes)
  const greens = ['#336C3E', '#488B53', '#52995A', '#5FA663', '#2E6238'];
  for (let i = 0; i < 1400; i++) {
    const x = rand(i * 3.1 + 11) * size;
    const y = rand(i * 7.3 + 29) * size;
    const r = 4 + rand(i * 1.7 + 7) * 16;
    ctx.fillStyle = greens[Math.floor(rand(i * 5.9 + 3) * greens.length)];
    ctx.globalAlpha = 0.14;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 6);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createCanvasFabricTexture() {
  const size = 128;
  const canvas = createCanvas(size);
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#FFF5E4';
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = '#E5D5BA';
  ctx.globalAlpha = 0.45;
  ctx.lineWidth = 1;
  for (let i = 0; i < size; i += 4) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, size);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(size, i);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createGlowSpriteTexture() {
  const size = 64;
  const canvas = createCanvas(size);
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(size / 2, size / 2, 2, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(255, 245, 200, 1)');
  grad.addColorStop(0.35, 'rgba(245, 178, 30, 0.72)');
  grad.addColorStop(1, 'rgba(245, 158, 11, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(canvas);
}
