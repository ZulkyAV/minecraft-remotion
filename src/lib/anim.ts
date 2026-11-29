export type V3 = [number, number, number];

export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const smooth = (t: number) => {
  const x = clamp(t);
  return x * x * (3 - 2 * x);
};

/** Seeded RNG: hasil identik di setiap render (deterministic). */
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Noise halus berbasis sinus, murni fungsi dari waktu. */
export const wave = (t: number, seed = 0) =>
  Math.sin(t * 1.3 + seed) * 0.5 +
  Math.sin(t * 2.9 + seed * 1.7) * 0.3 +
  Math.sin(t * 5.1 + seed * 2.3) * 0.2;

type Key = {t: number; v: number[]};

/** Interpolasi Hermite (tangen selisih tengah) antar keyframe. Halus dan tanpa patah. */
export function hermite(keys: Key[], t: number, tension = 0.8): number[] {
  const n = keys.length;
  if (t <= keys[0].t) return keys[0].v.slice();
  if (t >= keys[n - 1].t) return keys[n - 1].v.slice();
  let i = 0;
  while (i < n - 2 && t >= keys[i + 1].t) i++;
  const k0 = keys[i];
  const k1 = keys[i + 1];
  const km = keys[Math.max(0, i - 1)];
  const kp = keys[Math.min(n - 1, i + 2)];
  const h = k1.t - k0.t;
  const s = (t - k0.t) / h;
  const s2 = s * s;
  const s3 = s2 * s;
  const h00 = 2 * s3 - 3 * s2 + 1;
  const h10 = s3 - 2 * s2 + s;
  const h01 = -2 * s3 + 3 * s2;
  const h11 = s3 - s2;
  return k0.v.map((p0, d) => {
    const p1 = k1.v[d];
    const m0 = ((p1 - km.v[d]) / (k1.t - km.t)) * tension;
    const m1 = ((kp.v[d] - p0) / (kp.t - k0.t)) * tension;
    return h00 * p0 + h10 * h * m0 + h01 * p1 + h11 * h * m1;
  });
}

/** Track pose: tiap field di-keyframe; field yang tidak disebut dibawa dari key sebelumnya. */
export function buildTrack<P extends Record<string, number>>(
  base: P,
  keys: {t: number; p: Partial<P>}[],
): (t: number) => P {
  const names = Object.keys(base) as (keyof P)[];
  const full: {t: number; p: P}[] = [];
  let cur = {...base};
  for (const k of keys) {
    cur = {...cur, ...k.p};
    full.push({t: k.t, p: {...cur}});
  }
  return (t: number) => {
    const out = {} as P;
    for (const n of names) {
      const arr = hermite(
        full.map((f) => ({t: f.t, v: [f.p[n]]})),
        t,
        0.6,
      );
      out[n] = arr[0] as P[keyof P];
    }
    return out;
  };
}
