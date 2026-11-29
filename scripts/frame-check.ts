import * as THREE from 'three';
import {CAMERA_KEYS} from '../src/config';
import {hermite} from '../src/lib/anim';

const posKeys = CAMERA_KEYS.map((k) => ({t: k.t, v: k.pos as number[]}));
const tgtKeys = CAMERA_KEYS.map((k) => ({t: k.t, v: k.tgt as number[]}));
const fovKeys = CAMERA_KEYS.map((k) => ({t: k.t, v: [k.fov]}));
const aHead = new THREE.Vector3(0.85, 1.0, -1.3);
const bHead = new THREE.Vector3(0.75, 1.0, 2.2);
const lap = new THREE.Vector3(0.05, 0.8, -1.35);
const table = new THREE.Vector3(-0.05, 0.8, 0.2);
const fmt = (v: THREE.Vector3, cam: THREE.PerspectiveCamera) => {
  const p = v.clone().project(cam);
  const ok = p.z < 1 && Math.abs(p.x) <= 1 && Math.abs(p.y) <= 1;
  return ok ? `(${p.x.toFixed(2)},${p.y.toFixed(2)})` : '  -  ';
};
console.log('t     A-head       B-head       gaming-lap   table-mid   | camspeed(m/s) fov');
let prev: number[] | null = null;
for (let t = 0; t <= 17.5; t += 0.5) {
  const pos = hermite(posKeys, t), tgt = hermite(tgtKeys, t), fov = hermite(fovKeys, t)[0];
  const cam = new THREE.PerspectiveCamera(fov, 1080 / 1920, 0.05, 60);
  cam.position.set(pos[0], pos[1], pos[2]); cam.lookAt(tgt[0], tgt[1], tgt[2]); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
  const sp = prev ? Math.hypot(pos[0] - prev[0], pos[1] - prev[1], pos[2] - prev[2]) / 0.5 : 0;
  prev = pos;
  console.log(t.toFixed(1).padStart(4), fmt(aHead, cam).padEnd(12), fmt(bHead, cam).padEnd(12), fmt(lap, cam).padEnd(12), fmt(table, cam).padEnd(12), '|', sp.toFixed(2), fov.toFixed(0));
}
// overshoot check: min/max of spline vs keys
let minY = 9, maxY = -9;
for (let t = 0; t <= 17.5; t += 0.05) { const p = hermite(posKeys, t); minY = Math.min(minY, p[1]); maxY = Math.max(maxY, p[1]); }
console.log('camera Y range', minY.toFixed(2), maxY.toFixed(2));
