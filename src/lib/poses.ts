import {POSE_BASE, Pose} from '../components/MinecraftHuman';
import {buildTrack, clamp, smooth, wave} from './anim';

/** Kedip periodik: murni fungsi dari waktu, jadi render selalu identik. */
const blinkAt = (t: number, period: number, off: number) => {
  const ph = (t + off) % period;
  return ph < 0.14 ? Math.sin((ph / 0.14) * Math.PI) : 0;
};

/* ================= Karakter A: kaos putih, duduk di kasur, laptop lalu controller ================= */
const A0: Pose = {
  ...POSE_BASE,
  tp: 0.3, hp: 0.15, hy: 0,
  lsx: -1.5, rsx: -1.5, lel: -0.4, rel: -0.4, lsz: -0.1, rsz: -0.1,
  lhx: -1.9, lkn: 1.5, lhz: 0.2, rhx: -1.9, rkn: 1.5, rhz: 0.2,
  smile: 0.25,
};

const trackA = buildTrack(A0, [
  {t: 0, p: {}},
  {t: 4.2, p: {}},
  // 4.2-5.0: lepas keyboard, ambil controller (kamera sedang melihat halaman)
  {t: 5.0, p: {tp: 0.25, hp: 0.35, lsx: -0.6, lel: -1.2, lsz: -0.35, rsx: -0.6, rel: -1.2, rsz: -0.35}},
  {t: 5.8, p: {hy: 0.3}},
  {t: 6.5, p: {hy: 0.8, smile: 0.35}},
  {t: 7.6, p: {hy: 0.9, hp: 0.3}},
  {t: 8.4, p: {hy: 0.25}},
  {t: 9.0, p: {hy: 0.1, hp: 0.4, tp: 0.3}},
  {t: 11.8, p: {}},
  // 12 s: tangan kiri (gelang) terulur ke arah meja
  {t: 12.2, p: {lsx: -1.3, lel: -0.3, lsz: -0.05, hp: 0.1, tp: 0.2}},
  {t: 12.8, p: {lsx: -0.6, lel: -1.2, lsz: -0.35}},
  {t: 13.6, p: {hy: 0, hp: 0.1, tp: 0.15}},
  // 14.5 s: kepala A masuk ke frame, menoleh ke B
  {t: 14.6, p: {hy: 0.9, tp: 0.1, smile: 0.7, mouth: 0.3}},
  {t: 16.0, p: {hy: 0.85, smile: 0.8, mouth: 0.45}},
  {t: 17.5, p: {hy: 0.5, smile: 0.5, mouth: 0.15}},
]);

export const poseA = (t: number): Pose => {
  const p = trackA(t);
  const typing = 1 - smooth((t - 4.4) / 0.6);
  p.lel += typing * 0.05 * Math.sin(t * 13);
  p.rel += typing * 0.05 * Math.sin(t * 11 + 1);
  p.tp += 0.008 * Math.sin(t * 2.2);
  p.hy += 0.03 * wave(t * 0.7, 1);
  p.blink = blinkAt(t, 3.4, 0.6);
  return p;
};

/* ================= Karakter B: kaos hitam, bersandar tiang, tertawa, tangan ke mulut ================= */
const B0: Pose = {
  ...POSE_BASE,
  tp: -0.15, hp: 0, hy: 0.6,
  lsx: -0.8, lsz: -0.25, lel: -1.3, rsx: -0.8, rsz: -0.25, rel: -1.3,
  lhx: -1.9, lkn: 1.6, lhz: 0.12, rhx: -1.5, rkn: 0.7, rhz: 0.15,
  smile: 0.5, mouth: 0.05,
};

const trackB = buildTrack(B0, [
  {t: 0, p: {}},
  {t: 1.0, p: {hy: 0.5}},
  {t: 2.0, p: {hy: 0.65, smile: 0.6}},
  {t: 2.6, p: {hy: 0.5, mouth: 0.3, smile: 0.8}},
  {t: 3.2, p: {mouth: 0.05, smile: 0.5}},
  {t: 8.0, p: {hy: 0.4}},
  {t: 8.3, p: {smile: 0.9, mouth: 0.6, squint: 0.6, hy: 0.2}},
  {t: 9.2, p: {smile: 0.8, mouth: 0.4, squint: 0.4}},
  {t: 11.5, p: {smile: 0.6, mouth: 0.1, squint: 0.1, hy: 0.4}},
  // 12.6 s: tangan kanan naik ke mulut
  {t: 12.6, p: {rsx: -0.9, rsz: -0.6, rel: -2.1, hy: 0.45, smile: 0.9, mouth: 0.2}},
  {t: 13.8, p: {squint: 0.7, mouth: 0.5, smile: 1}},
  {t: 15.0, p: {squint: 0.9, mouth: 0.8, tp: -0.25, hp: -0.15}},
  {t: 15.8, p: {squint: 0.9, mouth: 0.6, tp: -0.2, hp: -0.1}},
  {t: 16.8, p: {squint: 0.5, mouth: 0.3, tp: -0.15, hp: 0}},
  {t: 17.5, p: {smile: 0.9}},
]);

const laughEnv = (t: number) =>
  smooth((t - 8.2) / 0.3) * (1 - smooth((t - 9.4) / 0.5)) +
  smooth((t - 13.2) / 0.5) * (1 - smooth((t - 16.8) / 0.6));

export const poseB = (t: number): Pose => {
  const p = trackB(t);
  const l = clamp(laughEnv(t), 0, 1);
  p.hp += l * 0.08 * Math.sin(t * 17);
  p.tp += l * 0.05 * Math.sin(t * 17 + 1);
  p.mouth = clamp(p.mouth + l * 0.25 * Math.abs(Math.sin(t * 17)), 0, 1);
  p.hy += 0.03 * wave(t * 0.6, 4);
  p.blink = blinkAt(t, 4.1, 1.3);
  return p;
};
