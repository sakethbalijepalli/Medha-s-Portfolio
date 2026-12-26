import * as THREE from 'three';

// Small seeded random, so every visit draws the same wear and the same bells.
export const seeded = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// Metal only shows what surrounds it. This is a small stage: warm lamps overhead,
// a cool side light and a dark floor, turned into reflections in code.
export const stageLight = (renderer: THREE.WebGLRenderer) => {
  const room = new THREE.Scene();
  const shell = new THREE.Mesh(new THREE.SphereGeometry(20, 32, 16), new THREE.MeshBasicMaterial({ color: 0x4a3a44, side: THREE.BackSide }));
  room.add(shell);
  const panel = (color: number, power: number, w: number, h: number, x: number, y: number, z: number) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide }));
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    room.add(m);
  };
  panel(0xffe9c4, 9, 7, 4, -5, 11, 5);
  panel(0xfff4e2, 7, 3, 9, 11, 5, 5);
  panel(0xffd2a8, 4, 10, 2.5, 0, 8, -9);
  panel(0xb7a4ff, 3, 3, 10, -13, 2, 1);
  panel(0xffffff, 2.2, 12, 2, 0, 3.5, 13);
  panel(0x1a0d12, 1, 30, 30, 0, -9, 0);
  const gen = new THREE.PMREMGenerator(renderer);
  const target = gen.fromScene(room, 0.03);
  gen.dispose();
  room.traverse(o => { if (o instanceof THREE.Mesh) { o.geometry.dispose(); o.material.dispose(); } });
  return target;
};

export const canvasTexture = (w: number, h: number, draw: (c: CanvasRenderingContext2D) => void, color = false) => {
  const el = document.createElement('canvas');
  el.width = w; el.height = h;
  draw(el.getContext('2d')!);
  const t = new THREE.CanvasTexture(el);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  if (color) t.colorSpace = THREE.SRGBColorSpace;
  return t;
};

export const disposeTree = (root: THREE.Object3D) => root.traverse(o => {
  const m = o as THREE.Mesh;
  m.geometry?.dispose();
  for (const mat of [m.material].flat()) {
    if (!mat) continue;
    for (const v of Object.values(mat)) if (v instanceof THREE.Texture) v.dispose();
    mat.dispose();
  }
});

// A turned shape meets itself at one line. Share the shading across it, so no seam shows.
export const smoothSeam = (geo: THREE.BufferGeometry, around: number) => {
  const n = geo.attributes.normal, per = n.count / (around + 1), v = new THREE.Vector3(), w = new THREE.Vector3();
  for (let i = 0; i < per; i++) {
    const last = around * per + i;
    v.fromBufferAttribute(n, i).add(w.fromBufferAttribute(n, last)).normalize();
    n.setXYZ(i, v.x, v.y, v.z); n.setXYZ(last, v.x, v.y, v.z);
  }
};
