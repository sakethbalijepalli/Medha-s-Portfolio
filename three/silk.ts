import * as THREE from 'three';
import { canvasTexture, seeded } from './materials';

// The pleated front of a Kuchipudi costume, which opens like a fan when the dancer bends her knees.
// Colors from _GMD5036.jpg: violet silk woven with copper thread, so it turns copper at an angle.
// This one is designed, not copied: the photo shows the pleats folded.
const PLEATS = 23, ACROSS = 10, ALONG = 30, INNER = 0.03;

export interface Silk { group: THREE.Group; set: (open: number, wave: number, time: number) => void; }

export const createSilk = (): Silk => {
  const cols = PLEATS * ACROSS + 1, rows = ALONG + 1;
  const pos = new Float32Array(cols * rows * 3), uv = new Float32Array(cols * rows * 2), idx: number[] = [];
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    const k = i * rows + j;
    uv[k * 2] = (i / (cols - 1)) * PLEATS; uv[k * 2 + 1] = j / ALONG;
    if (i < cols - 1 && j < ALONG) idx.push(k, k + 1, k + rows, k + 1, k + rows + 1, k + rows);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage));
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  geo.setIndex(idx);

  // v runs from the waist to the hem. Copper zari: a wide border at the hem and two thin lines.
  const W = 256, H = 2048;
  const zari = (c: CanvasRenderingContext2D, silk: string, metal: string, fine: string) => {
    c.fillStyle = silk; c.fillRect(0, 0, W, H);
    const band = (from: number, to: number) => { c.fillStyle = metal; c.fillRect(0, H * (1 - to), W, H * (to - from)); };
    band(0.845, 0.985); band(0.79, 0.8); band(0.765, 0.77); band(0.5, 0.506);
    // Temple-tooth edge, a common border on South Indian silk
    c.fillStyle = metal;
    for (let x = 0; x < W; x += 64) { c.beginPath(); c.moveTo(x, H * 0.156); c.lineTo(x + 32, H * 0.187); c.lineTo(x + 64, H * 0.156); c.fill(); }
    c.fillStyle = fine;
    for (let x = 0; x < W; x += 64) for (const v of [0.05, 0.085, 0.12]) { c.beginPath(); c.moveTo(x + 32, H * v - 26); c.lineTo(x + 50, H * v); c.lineTo(x + 32, H * v + 26); c.lineTo(x + 14, H * v); c.fill(); }
  };
  const color = canvasTexture(W, H, c => zari(c, '#5a1f9e', '#f0a06a', '#7a2a86'), true);
  const metal = canvasTexture(W, H, c => zari(c, 'rgb(0,120,60)', 'rgb(0,100,215)', 'rgb(0,120,70)'));
  const weave = canvasTexture(512, 512, c => {
    const r = seeded(11);
    c.fillStyle = '#808080'; c.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 512; i += 2) { const v = 105 + r() * 60; c.fillStyle = `rgba(${v},${v},${v},.8)`; c.fillRect(i, 0, 1, 512); c.fillRect(0, i, 512, 1); }
  });
  weave.repeat.set(1, 6);
  const mat = new THREE.MeshPhysicalMaterial({ map: color, roughnessMap: metal, metalnessMap: metal, roughness: 1, metalness: 1, bumpMap: weave, bumpScale: 0.5, side: THREE.DoubleSide, sheen: 0.8, sheenRoughness: 0.4, sheenColor: 0xa45cff });
  // Shot silk: the crossing thread shows as the cloth turns away from you.
  mat.onBeforeCompile = s => {
    s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      float turn = 1.0 - abs(dot(normalize(normal), isOrthographic ? vec3(0.0, 0.0, 1.0) : normalize(vViewPosition)));
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.93, 0.36, 0.24), smoothstep(0.32, 0.95, turn) * 0.62);`);
  };
  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = 'silk';
  mesh.castShadow = mesh.receiveShadow = true;
  mesh.frustumCulled = false;
  const group = new THREE.Group();
  group.name = 'silk-fan';
  group.add(mesh);

  // Seen in the photo as near-black folds; a little violet light keeps them silk.
  mat.emissive = new THREE.Color(0x2a0a5c); mat.emissiveIntensity = 0.55;

  const set = (open: number, wave: number, time: number) => {
    const spread = 0.12 + open * 1.62; // half angle
    for (let i = 0; i < cols; i++) {
      const u = i / (cols - 1), f = (u * PLEATS) % 1;
      // A rounded fold, not a sharp zigzag
      const tri = 1 - 4 * Math.abs(f - 0.5), fold = Math.sin(tri * 1.35) / Math.sin(1.35);
      const base = (u * 2 - 1) * spread;
      for (let j = 0; j < rows; j++) {
        const v = j / ALONG, r = INNER + v * (1 - INNER);
        const depth = (0.018 + 0.062 * v) * (1.25 - 0.45 * open);
        const drift = Math.sin(base * 3.2 - time * 1.25) * wave * v * v;
        const a = base + drift * 0.035;
        const k = (i * rows + j) * 3;
        const rr = r * (1 + 0.006 * Math.sin(base * 9 + 2) * v);
        pos[k] = Math.sin(a) * rr;
        pos[k + 1] = Math.cos(a) * rr;
        pos[k + 2] = fold * depth + drift * 0.12 - Math.abs(u - 0.5) * 0.12 * v;
      }
    }
    geo.attributes.position.needsUpdate = true;
    geo.computeVertexNormals();
  };
  set(1, 0, 0);
  return { group, set };
};

// The same cloth laid straight, as a hem: used for the border images.
export const createHem = (pleats = PLEATS) => {
  const silk = createSilk();
  const mesh = silk.group.children[0] as THREE.Mesh;
  const p = mesh.geometry.attributes.position, uv = mesh.geometry.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    const u = uv.getX(i), v = uv.getY(i), f = u % 1, tri = 1 - 4 * Math.abs(f - 0.5);
    p.setXYZ(i, (u / pleats) * 5, v - 1, (Math.sin(tri * 1.35) / Math.sin(1.35)) * 0.06);
  }
  mesh.geometry.computeVertexNormals();
  return silk.group;
};
