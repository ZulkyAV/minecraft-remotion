import * as THREE from 'three';

// Target dari video referensi (detik 9-11.5), dalam NDC (x kanan +, y atas +):
const targets = [
  {name: 'gaming laptop', p: new THREE.Vector3(0.05, 0.8, -1.35), x: -0.35, y: -0.4, w: 1.0},
  {name: 'jendela', p: new THREE.Vector3(-0.55, 1.55, 2.95), x: 0.45, y: 0.5, w: 0.6},
  {name: 'B (harus di luar frame)', p: new THREE.Vector3(0.75, 1.0, 2.2), x: -1.35, y: 0.3, w: 0.5},
  {name: 'tengah meja', p: new THREE.Vector3(-0.05, 0.8, 0.4), x: -0.45, y: 0.05, w: 0.4},
];
let best = {err: 1e9, s: ''};
for (const fov of [60, 64, 68, 72])
  for (let x = 0.0; x <= 0.7; x += 0.1)
    for (let y = 0.9; y <= 1.6; y += 0.1)
      for (let z = -2.6; z <= -1.7; z += 0.1)
        for (let ty = -0.2; ty <= 1.6; ty += 0.1)
          for (let tx = -1.6; tx <= -0.3; tx += 0.1) {
            const cam = new THREE.PerspectiveCamera(fov, 1080 / 1920, 0.05, 60);
            cam.position.set(x, y, z);
            cam.lookAt(tx, ty, 1.3);
            cam.updateMatrixWorld();
            cam.updateProjectionMatrix();
            let err = 0;
            for (const t of targets) {
              const n = t.p.clone().project(cam);
              if (n.z > 1) { err += 100; continue; }
              err += t.w * ((n.x - t.x) ** 2 + (n.y - t.y) ** 2);
            }
            if (err < best.err) best = {err, s: `fov ${fov} pos(${x.toFixed(1)},${y.toFixed(1)},${z.toFixed(1)}) tgt(${tx.toFixed(1)},${ty.toFixed(1)},1.3)`};
          }
console.log(best.err.toFixed(3), best.s);
