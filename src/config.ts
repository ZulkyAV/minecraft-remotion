import type {V3} from './lib/anim';

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
/** Video referensi: 17,5 detik. */
export const DURATION_IN_FRAMES = 525;

/** Audio asli video referensi (public/original-audio.m4a), tanpa mengubah sinkronisasi. */
export const USE_ORIGINAL_AUDIO = true;
/** Teks yang memang ada di video asli (bagian bawah layar). */
export const SHOW_ORIGINAL_CAPTION = true;
export const CAPTION_TEXT = 'Lapor komandan masih sini bersama @_aprntoo @vwxysff';
/** Rokok kecil di tangan Karakter B pada detik 13-17 (ada di rekaman asli). */
export const SHOW_CIGARETTE = true;

export type CamKey = {t: number; pos: V3; tgt: V3; fov: number};

/**
 * Koreografi kamera hasil analisis frame-by-frame (sampling 2 fps).
 * Koordinat dunia: x = timur, y = atas, z = selatan. Satuan ~ meter.
 * Meja memanjang sumbu z, Karakter A di ujung utara meja (z -1.3),
 * Karakter B di ujung selatan (z 1.9) dekat tiang merah muda.
 */
export const CAMERA_KEYS: CamKey[] = [
  // 0-3 s: A dari kejauhan, kamera ayun ke kanan menuju B, lalu kembali
  {t: 0.0, pos: [-0.1, 1.55, 1.5], tgt: [0.45, 0.85, -1.8], fov: 66},
  {t: 0.5, pos: [-0.12, 1.5, 1.3], tgt: [0.4, 0.7, -1.5], fov: 64},
  {t: 1.0, pos: [-0.15, 1.45, 1.2], tgt: [0.9, 0.9, 0.6], fov: 64},
  {t: 1.5, pos: [-0.15, 1.4, 1.1], tgt: [0.75, 1.0, 2.0], fov: 62},
  {t: 2.0, pos: [-0.1, 1.4, 1.0], tgt: [0.7, 1.0, 2.0], fov: 60},
  {t: 2.5, pos: [-0.2, 1.4, 0.7], tgt: [0.2, 1.0, 1.8], fov: 60},
  // 3-5 s: kembali ke A, lalu turun ke halaman (ember, sandal)
  {t: 3.0, pos: [-0.45, 1.55, 1.0], tgt: [0.5, 0.8, -1.6], fov: 66},
  {t: 3.5, pos: [-0.6, 1.5, 0.9], tgt: [-0.2, 0.4, -2.4], fov: 66},
  {t: 4.0, pos: [-0.9, 1.45, 0.9], tgt: [-0.5, 0.5, -3.0], fov: 68},
  {t: 4.5, pos: [-0.9, 1.45, 0.9], tgt: [-0.1, 0.5, -3.0], fov: 68},
  {t: 5.0, pos: [-0.5, 1.45, 0.8], tgt: [0.7, 0.5, -2.4], fov: 66},
  // 5.5-8 s: mendekat ke A (close-up profil)
  {t: 5.5, pos: [0.1, 1.4, 0.5], tgt: [0.95, 0.5, -1.4], fov: 64},
  {t: 6.0, pos: [1.0, 1.3, 0.0], tgt: [0.95, 0.85, -1.2], fov: 62},
  {t: 6.5, pos: [1.05, 1.28, -0.1], tgt: [0.95, 0.9, -1.2], fov: 58},
  {t: 7.0, pos: [1.05, 1.25, -0.25], tgt: [0.95, 0.95, -1.2], fov: 54},
  {t: 7.5, pos: [1.05, 1.25, -0.3], tgt: [0.95, 0.98, -1.2], fov: 50},
  // 8-8.5 s: whip-pan cepat ke meja
  {t: 8.0, pos: [0.85, 1.32, -0.7], tgt: [0.3, 0.9, 0.6], fov: 58},
  {t: 8.5, pos: [0.4, 1.42, -1.7], tgt: [-0.2, 0.7, 0.9], fov: 64},
  // 9-12 s: framing hampir statis (jendela, laptop gaming, kepadatan meja)
  {t: 9.0, pos: [0.1, 1.1, -2.0], tgt: [-0.4, 0.4, 1.3], fov: 60},
  {t: 10.5, pos: [0.12, 1.09, -2.0], tgt: [-0.42, 0.4, 1.3], fov: 60},
  {t: 11.5, pos: [0.14, 1.08, -1.98], tgt: [-0.4, 0.4, 1.3], fov: 60},
  // 12-17.5 s: turun ke meja, tangan A, lalu B tertawa
  {t: 12.0, pos: [0.3, 1.1, -1.9], tgt: [-0.2, 0.7, -0.5], fov: 70},
  {t: 12.5, pos: [0.6, 1.25, -1.9], tgt: [0.4, 0.9, 0.6], fov: 68},
  {t: 13.0, pos: [0.55, 1.3, -1.9], tgt: [0.5, 1.0, 1.8], fov: 62},
  {t: 13.5, pos: [0.5, 1.2, -1.9], tgt: [0.35, 1.0, 1.9], fov: 62},
  {t: 14.0, pos: [0.55, 1.3, -1.8], tgt: [0.6, 1.05, 2.0], fov: 56},
  {t: 14.5, pos: [0.6, 1.35, -1.8], tgt: [0.65, 1.05, 2.0], fov: 54},
  {t: 15.0, pos: [0.7, 1.05, -1.2], tgt: [0.9, 1.1, 2.1], fov: 62},
  {t: 15.5, pos: [0.7, 1.1, -1.1], tgt: [0.8, 1.1, 2.1], fov: 54},
  {t: 16.0, pos: [0.55, 1.25, -1.8], tgt: [0.65, 1.05, 2.0], fov: 58},
  {t: 16.5, pos: [0.55, 1.3, -1.9], tgt: [0.3, 0.95, 1.2], fov: 62},
  {t: 17.5, pos: [0.55, 1.3, -1.9], tgt: [0.3, 0.9, 1.0], fov: 62},
];
