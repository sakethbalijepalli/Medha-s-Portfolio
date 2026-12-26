import * as THREE from 'three';
import { canvasTexture, seeded, smoothSeam } from './materials';

// The ankle bells, after the cuffs in _GMD5036.jpg.
// Seen in the photo: a dark glossy leather cuff, wider at the top, about five staggered rows of round
// brass bells, each with a slit that ends in two small holes. Assumed: the back and the buckles.

// The slit and its two end holes are cut out of the sphere itself, so you see into the bell.
const cutSlit = (mat: THREE.Material) => {
  mat.onBeforeCompile = shader => {
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vBell;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvBell = position;');
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vBell;').replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
      vec3 bell = normalize(vBell);
      float along = atan(bell.y, bell.z), across = asin(bell.x);
      if (min(length(vec2(abs(along) - 0.92, across)) - 0.2, max(abs(across) - 0.075, abs(along) - 0.92)) < 0.0) discard;`);
  };
};

const HEIGHT = 1.0;
const radiusAt = (y: number) => 0.6 + 0.085 * (y / HEIGHT) + 0.015 * Math.sin(y * 7);

export interface BellCuff { group: THREE.Group; ring: (power?: number) => void; update: (dt: number) => boolean; }

export const createBells = (seed = 5): BellCuff => {
  const rand = seeded(seed);
  const group = new THREE.Group();
  group.name = 'ankle-bells';

  // Leather, drawn as one closed section: outer wall, rolled lip, inner wall
  const outer = Array.from({ length: 15 }, (_, i) => { const y = (i / 14) * HEIGHT; return new THREE.Vector2(radiusAt(y), y); });
  const T = 0.05;
  const lip = (y: number, up: number) => [0.25, 0.5, 0.75].map(t => new THREE.Vector2(radiusAt(y) - (T / 2) * (1 - Math.cos(t * Math.PI)), y + up * (T / 2) * Math.sin(t * Math.PI)));
  const inner = [...outer].reverse().map(v => new THREE.Vector2(v.x - T, v.y));
  const profile = [...outer, ...lip(HEIGHT, 1), ...inner, ...lip(0, -1).reverse(), outer[0].clone()];
  const leatherGeo = new THREE.LatheGeometry(profile, 96);
  // Worn to the shape of an ankle: soft creases, and a top edge that is not quite level.
  const lp = leatherGeo.attributes.position;
  for (let i = 0; i < lp.count; i++) {
    const x = lp.getX(i), y = lp.getY(i), z = lp.getZ(i), a = Math.atan2(z, x);
    const k = 1 + 0.012 * Math.sin(a * 7 + y * 9) + 0.009 * Math.sin(a * 13 - y * 15);
    lp.setXYZ(i, x * k, y + 0.025 * Math.sin(a * 2 + 0.6) * (y / HEIGHT), z * k);
  }
  leatherGeo.computeVertexNormals();
  smoothSeam(leatherGeo, 96);
  const grain = canvasTexture(1024, 512, c => {
    const r = seeded(4);
    c.fillStyle = '#808080'; c.fillRect(0, 0, 1024, 512);
    for (let i = 0; i < 5200; i++) { const v = r() > 0.5 ? 255 : 0; c.fillStyle = `rgba(${v},${v},${v},.09)`; c.beginPath(); c.ellipse(r() * 1024, r() * 512, 2 + r() * 7, 1 + r() * 4, r() * 3, 0, 7); c.fill(); }
    c.lineWidth = 2;
    for (let i = 0; i < 46; i++) { const x = r() * 1024, y = r() * 512; c.strokeStyle = 'rgba(0,0,0,.28)'; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 30, y + (r() - 0.5) * 60, x + 40 + r() * 90, y + (r() - 0.5) * 50); c.stroke(); }
  });
  const leather = new THREE.MeshPhysicalMaterial({ color: 0x4a2415, roughness: 0.55, clearcoat: 0.6, clearcoatRoughness: 0.35, bumpMap: grain, bumpScale: 5 });
  const cuff = new THREE.Mesh(leatherGeo, leather);
  cuff.name = 'cuff';
  cuff.castShadow = cuff.receiveShadow = true;
  group.add(cuff);

  // Staggered rows. A little unevenness: they are sewn on by hand.
  const spots: { pos: THREE.Vector3; quat: THREE.Quaternion; size: number; phase: number }[] = [];
  const rows = 5, perRow = 20, R = 0.083;
  for (let r = 0; r < rows; r++) for (let i = 0; i < perRow; i++) {
    const a = ((i + (r % 2) / 2) / perRow) * Math.PI * 2 + (rand() - 0.5) * 0.05;
    const y = 0.1 + r * 0.168 + (rand() - 0.5) * 0.026;
    const d = radiusAt(y) + R * 0.86;
    const pos = new THREE.Vector3(Math.sin(a) * d, y, Math.cos(a) * d);
    const quat = new THREE.Quaternion().setFromEuler(new THREE.Euler((rand() - 0.2) * 0.45, a + (rand() - 0.5) * 0.35, 0.95 + (rand() - 0.5) * 1.1, 'YXZ'));
    spots.push({ pos, quat, size: R * (0.96 + rand() * 0.08), phase: rand() * 6.28 });
  }
  const brass = new THREE.MeshStandardMaterial({ color: 0xd6b25a, metalness: 1, roughness: 0.25, side: THREE.DoubleSide });
  cutSlit(brass);
  const shell = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 28, 20), brass, spots.length);
  const loop = new THREE.MeshStandardMaterial({ color: 0xb8923f, metalness: 1, roughness: 0.4 });
  const dark = new THREE.InstancedMesh(new THREE.SphereGeometry(0.9, 14, 10), new THREE.MeshStandardMaterial({ color: 0x140a05, roughness: 1 }), spots.length);
  const shank = new THREE.InstancedMesh(new THREE.TorusGeometry(0.34, 0.13, 6, 12), loop, spots.length);
  shell.name = 'bells'; dark.name = 'bell-hollows'; shank.name = 'bell-loops';
  shell.castShadow = shell.receiveShadow = true;
  group.add(shell, dark, shank);

  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), tilt = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3(), p = new THREE.Vector3(), back = new THREE.Vector3();
  let shake = 0, clock = 0;
  const place = () => {
    spots.forEach((b, i) => {
      const k = shake * 0.32;
      e.set(Math.sin(clock * 34 + b.phase) * k, Math.cos(clock * 29 + b.phase * 2) * k, 0);
      q.copy(b.quat).multiply(tilt.setFromEuler(e));
      p.copy(b.pos); p.y += Math.sin(clock * 40 + b.phase) * k * 0.03;
      s.setScalar(b.size);
      m.compose(p, q, s); shell.setMatrixAt(i, m); dark.setMatrixAt(i, m);
      back.set(0, 0, -1.08).applyQuaternion(q).multiplyScalar(b.size).add(p);
      m.compose(back, q, s); shank.setMatrixAt(i, m);
    });
    shell.instanceMatrix.needsUpdate = dark.instanceMatrix.needsUpdate = shank.instanceMatrix.needsUpdate = true;
  };
  place();
  return {
    group,
    ring: (power = 1) => { shake = Math.min(1, shake + power); },
    update: dt => {
      if (shake < 0.004) return false;
      clock += dt; shake *= Math.exp(-dt * 3.1);
      if (shake < 0.004) shake = 0;
      place();
      return true;
    },
  };
};
