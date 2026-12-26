import * as THREE from 'three';
import { disposeTree, stageLight } from './materials';
import { createPlate } from './plate';
import { createBells } from './bells';
import { createSilk } from './silk';

export interface Stage {
  resize: () => void;
  setVisible: (on: boolean) => void;
  setScroll: (away: number) => void;
  turn: (amount: number) => void;
  ring: () => void;
  bellAt: (clientX: number, clientY: number) => boolean;
  dispose: () => void;
}
interface Options { kind: 'silk' | 'brass'; onReady: () => void; onLost: () => void; still?: boolean; }

const ease = (t: number) => 1 - (1 - t) ** 4;

export const createStage = (canvas: HTMLCanvasElement, { kind, onReady, onLost, still = false }: Options): Stage => {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power', preserveDrawingBuffer: still });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  const small = window.innerWidth < 861;
  const scene = new THREE.Scene();
  const env = stageLight(renderer);
  scene.environment = env.texture;
  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 40);
  const key = new THREE.DirectionalLight(0xfff0d8, kind === 'silk' ? 1.6 : 2.4);
  scene.add(key, key.target);

  let visible = true, frame = 0, last = 0, clock = -0.55, ready = false, away = 0, awayNow = 0;
  let speed = 0, rest = 0;
  // Returns true once nothing is moving, so drawing can stop until the visitor does something
  let step: (dt: number) => boolean;
  let turner: THREE.Object3D | null = null;
  let ringAll = () => {};
  let hit: THREE.Object3D[] = [];

  if (kind === 'silk') {
    const silk = createSilk();
    scene.add(silk.group);
    // The frame holds the open fan exactly: 1.32 units tall, the waist 15% up from the bottom edge
    camera.fov = 15;
    camera.position.set(0, 0.46, 5.02);
    camera.lookAt(0, 0.46, 0);
    key.position.set(-1.5, 2.4, 2.6);
    step = dt => {
      // Hold still while the still picture hands over, so the two never show at once
      clock += dt;
      if (clock < 0) return false;
      awayNow += (away - awayNow) * Math.min(1, dt * 7);
      // Once, on arrival: the fan dips and opens, as it does when a dancer bends her knees
      const t = clock < 0.45 ? 1 - ease(clock / 0.45) * 0.42 : 0.58 + 0.42 * ease(Math.min(1, (clock - 0.45) / 1.5));
      // A ripple follows the opening and each scroll, then dies away
      if (Math.abs(away - awayNow) > 0.003) rest = Math.min(rest, 1.6);
      rest += dt;
      const ripple = Math.min(1, clock / 1.2) * Math.max(0, 1 - Math.max(0, rest - 1.8) / 2.2) ** 2;
      silk.set(Math.max(0.12, t * (1 - awayNow * 0.8)), ripple, clock);
      return clock > 2 && rest > 4;
    };
    if (still) silk.set(1, 0, 0);
  } else {
    renderer.shadowMap.enabled = true;
    key.position.set(-1.6, 3.2, 1.5);
    key.castShadow = true;
    key.shadow.mapSize.setScalar(small ? 1024 : 2048);
    Object.assign(key.shadow.camera, { left: -1.5, right: 1.5, top: 1.5, bottom: -1.5, near: 0.5, far: 8 });
    key.shadow.bias = -0.0005; key.shadow.normalBias = 0.012; key.shadow.radius = 5;
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), new THREE.ShadowMaterial({ opacity: 0.42, color: 0x0d0221 }));
    floor.rotation.x = -Math.PI / 2; floor.position.y = -0.025; floor.receiveShadow = true;
    const set = new THREE.Group();
    set.add(createPlate());
    // The two cuffs stand where her ankles are in the photo
    const left = createBells(5), right = createBells(17);
    for (const [b, x, z, turn] of [[left, -0.5, -0.06, 0.3], [right, 0.52, 0.1, -0.5]] as const) {
      b.group.scale.setScalar(0.44);
      b.group.position.set(x, 0.045, z);
      b.group.rotation.y = turn;
      set.add(b.group);
    }
    set.rotation.y = 0.12;
    scene.add(floor, set);
    turner = set;
    hit = [left.group, right.group];
    ringAll = () => { left.ring(); right.ring(0.9); };
    step = dt => {
      speed *= Math.exp(-dt * 1.5);
      rest += dt;
      // A slow turn on arrival, then it waits to be touched
      const drift = 0.32 * Math.max(0, 1 - rest / 3.6);
      set.rotation.y += (speed + drift) * dt;
      const ringing = [left.update(dt), right.update(dt)].some(Boolean);
      return !ringing && drift === 0 && Math.abs(speed) < 0.01;
    };
  }

  const draw = () => renderer.render(scene, camera);
  const loop = (now: number) => {
    frame = requestAnimationFrame(loop);
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
    last = now;
    const settled = step(dt);
    draw();
    if (settled) { cancelAnimationFrame(frame); frame = 0; }
  };
  const sync = () => {
    cancelAnimationFrame(frame); frame = 0;
    if (visible && !document.hidden && ready && !still) { last = performance.now(); frame = requestAnimationFrame(loop); }
  };
  const wake = () => { if (!frame) sync(); };
  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.75 : 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    if (kind === 'brass') {
      // Step back on narrow screens so the whole rim stays in view
      const d = 5.0 / Math.min(camera.aspect, 1.62) ** 0.92 + 0.35 + (camera.aspect > 1.5 ? 0.22 : 0);
      camera.position.set(0, d * 0.36, d * 0.933);
      camera.lookAt(0, 0.13, 0);
    }
    camera.updateProjectionMatrix();
    draw();
  };
  const lost = (e: Event) => { e.preventDefault(); cancelAnimationFrame(frame); onLost(); };
  document.addEventListener('visibilitychange', sync);
  canvas.addEventListener('webglcontextlost', lost);

  // Shaders are built without freezing the page, then the picture is swapped for the live scene.
  resize();
  let gone = false;
  renderer.compileAsync(scene, camera).then(() => { if (gone) return; ready = true; resize(); onReady(); sync(); });

  const ray = new THREE.Raycaster();
  return {
    resize,
    setVisible: on => { if (on !== visible) { visible = on; sync(); } },
    setScroll: v => { if (v !== away) { away = v; if (kind === 'silk') wake(); } },
    turn: amount => { if (turner) speed = Math.max(-7, Math.min(7, speed + amount)); wake(); },
    ring: () => { ringAll(); wake(); },
    bellAt: (x, y) => {
      const r = canvas.getBoundingClientRect();
      ray.setFromCamera(new THREE.Vector2(((x - r.left) / r.width) * 2 - 1, 1 - ((y - r.top) / r.height) * 2), camera);
      return hit.some(g => g.children.slice(0, 2).some(c => ray.intersectObject(c, false).length > 0));
    },
    dispose: () => {
      gone = true;
      cancelAnimationFrame(frame);
      document.removeEventListener('visibilitychange', sync);
      canvas.removeEventListener('webglcontextlost', lost);
      disposeTree(scene); env.dispose(); key.shadow.map?.dispose(); renderer.dispose();
    },
  };
};
