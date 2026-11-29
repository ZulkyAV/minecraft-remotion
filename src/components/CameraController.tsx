import {useLayoutEffect} from 'react';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {CAMERA_KEYS} from '../config';
import {hermite, smooth, wave} from '../lib/anim';
import {useSceneTime} from './SceneContext';

/**
 * Kamera: keyframe posisi + target (lookAt) + fov, interpolasi Hermite halus,
 * ditambah goyangan handheld kecil yang deterministic. Whip-pan (8-8.5 s) lebih goyang.
 */
export const CameraController: React.FC = () => {
  const {camera} = useThree();
  const {t} = useSceneTime();

  useLayoutEffect(() => {
    const posKeys = CAMERA_KEYS.map((k) => ({t: k.t, v: k.pos as number[]}));
    const tgtKeys = CAMERA_KEYS.map((k) => ({t: k.t, v: k.tgt as number[]}));
    const fovKeys = CAMERA_KEYS.map((k) => ({t: k.t, v: [k.fov]}));
    const pos = hermite(posKeys, t);
    const tgt = hermite(tgtKeys, t);
    const fov = hermite(fovKeys, t)[0];

    const whip = smooth((t - 7.9) / 0.3) * (1 - smooth((t - 8.8) / 0.4));
    const amp = 0.012 + whip * 0.03;
    pos[0] += wave(t * 0.8, 1) * amp;
    pos[1] += wave(t * 0.9, 2) * amp * 0.8;
    pos[2] += wave(t * 0.7, 3) * amp;
    tgt[0] += wave(t * 1.1, 4) * amp * 2;
    tgt[1] += wave(t * 1.0, 5) * amp * 2;

    camera.position.set(pos[0], pos[1], pos[2]);
    camera.lookAt(tgt[0], tgt[1], tgt[2]);
    camera.rotateZ(wave(t * 0.6, 6) * (0.006 + whip * 0.03));
    const cam = camera as THREE.PerspectiveCamera;
    cam.fov = fov;
    cam.near = 0.05;
    cam.far = 60;
    cam.updateProjectionMatrix();
    camera.updateMatrixWorld();
  });

  return null;
};
