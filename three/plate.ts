import * as THREE from 'three';
import { canvasTexture, seeded, smoothSeam } from './materials';

// The Tarangam plate, after the one under Medha's feet in _GMD5036.jpg.
// Seen in the photo: a flared rim, a thin bright lip, rows of punched dashes, a plain worn center.
// Not seen, so assumed: the underside. Rim radius is 1 unit.
const PROFILE: [number, number][] = [
  [0, 0], [0.3, 0], [0.55, 0.002], [0.7, 0.006], [0.77, 0.018], [0.815, 0.045], [0.85, 0.075],
  [0.9, 0.096], [0.95, 0.11], [0.985, 0.118], [0.998, 0.117], [1.0, 0.11], [0.99, 0.101],
  [0.95, 0.092], [0.9, 0.078], [0.86, 0.056], [0.825, 0.024], [0.78, -0.004], [0.7, -0.016], [0.4, -0.02], [0, -0.02],
];

export const createPlate = () => {
  const curve = new THREE.CatmullRomCurve3(PROFILE.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, 'centripetal');
  const pts = curve.getPoints(110).map(p => new THREE.Vector2(Math.max(p.x, 0), p.y));
  const geo = new THREE.LatheGeometry(pts.reverse(), 160);
  // Project the pattern straight down, so the punch marks sit on true circles.
  const pos = geo.attributes.position, uv = geo.attributes.uv;
  const rand = seeded(7);
  const dents = Array.from({ length: 9 }, () => [rand() * Math.PI * 2, 0.09 + rand() * 0.12, (rand() - 0.6) * 0.014]);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i), r = Math.hypot(x, z), a = Math.atan2(z, x);
    // The rim is hand-beaten: slightly uneven, as in the photo.
    if (r > 0.86) {
      const k = (r - 0.86) / 0.14;
      let dy = 0;
      for (const [c, w, d] of dents) { const da = Math.atan2(Math.sin(a - c), Math.cos(a - c)); dy += d * Math.exp(-(da * da) / (w * w)); }
      pos.setY(i, pos.getY(i) + k * (dy + 0.0025 * Math.sin(a * 5 + 1) + 0.0015 * Math.sin(a * 13)));
    }
    uv.setXY(i, 0.5 + x / 2.02, 0.5 + z / 2.02);
  }
  geo.computeVertexNormals();
  smoothSeam(geo, 160);
  for (let i = 0; i < pos.count; i++) if (Math.hypot(pos.getX(i), pos.getZ(i)) < 0.02) geo.attributes.normal.setXYZ(i, 0, pos.getY(i) > -0.01 ? 1 : -1, 0);

  const S = 2048, half = S / 2, unit = S / 2.02;
  const relief = canvasTexture(S, S, c => {
    const r = seeded(21);
    c.fillStyle = '#808080'; c.fillRect(0, 0, S, S);
    // Hammer marks, faint and everywhere
    for (let i = 0; i < 2600; i++) {
      const a = r() * 6.283, d = Math.sqrt(r()) * unit, x = half + Math.cos(a) * d, y = half + Math.sin(a) * d, s = 9 + r() * 26;
      const g = c.createRadialGradient(x, y, 0, x, y, s), v = r() > 0.5 ? 255 : 0;
      g.addColorStop(0, `rgba(${v},${v},${v},.05)`); g.addColorStop(1, `rgba(${v},${v},${v},0)`);
      c.fillStyle = g; c.fillRect(x - s, y - s, 2 * s, 2 * s);
    }
    c.translate(half, half);
    // Turned rings that frame the punched band
    for (const [rad, w, v] of [[0.4, 5, 40], [0.41, 3, 190], [0.735, 5, 50], [0.747, 3, 190], [0.9, 2, 100], [0.965, 3, 90]]) {
      c.strokeStyle = `rgb(${v},${v},${v})`; c.lineWidth = w; c.beginPath(); c.arc(0, 0, rad * unit, 0, 6.2832); c.stroke();
    }
    // Four rows of punched dashes
    [0.47, 0.535, 0.6, 0.665].forEach((rad, row) => {
      const n = Math.round(rad * 150);
      for (let i = 0; i < n; i++) {
        c.save(); c.rotate(((i + (row % 2) / 2) / n) * 6.28319 + (r() - 0.5) * 0.008); c.translate(rad * unit + (r() - 0.5) * 3, 0); c.rotate(0.35);
        c.fillStyle = 'rgba(200,200,200,.8)'; c.beginPath(); c.ellipse(0, 0, 15, 8.5, 0, 0, 7); c.fill();
        c.fillStyle = '#101010'; c.beginPath(); c.ellipse(0, 0, 10.5, 5, 0, 0, 7); c.fill();
        c.restore();
      }
    });
  });
  const wear = canvasTexture(1024, 1024, c => {
    const r = seeded(33);
    c.fillStyle = 'rgb(0,96,255)'; c.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 900; i++) {
      const x = r() * 1024, y = r() * 1024, s = 10 + r() * 70, g = c.createRadialGradient(x, y, 0, x, y, s), v = r() > 0.45 ? 170 : 55;
      g.addColorStop(0, `rgba(0,${v},255,.16)`); g.addColorStop(1, `rgba(0,${v},255,0)`);
      c.fillStyle = g; c.fillRect(x - s, y - s, 2 * s, 2 * s);
    }
    // Fine scratches from being danced on
    c.lineWidth = 1;
    for (let i = 0; i < 420; i++) {
      const x = r() * 1024, y = r() * 1024, a = r() * 6.283, l = 15 + r() * 90;
      c.strokeStyle = `rgba(0,${r() > 0.5 ? 190 : 40},255,.35)`; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); c.stroke();
    }
  });
  const mat = new THREE.MeshStandardMaterial({ color: 0xc9a650, metalness: 1, roughness: 0.8, bumpMap: relief, bumpScale: 2.2, roughnessMap: wear, metalnessMap: wear });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = 'plate';
  mesh.castShadow = mesh.receiveShadow = true;
  const group = new THREE.Group();
  group.name = 'tarangam-plate';
  group.add(mesh);
  return group;
};
