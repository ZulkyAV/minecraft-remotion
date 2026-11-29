import React, {useMemo} from 'react';
import {Box, Cyl, Contact} from '../lib/voxel';
import {rng, V3} from '../lib/anim';
import {tex} from '../lib/textures';
import {useSceneTime} from './SceneContext';
import {wave} from '../lib/anim';

const PINK = '#e0729d';

/** Mangga/pohon di balik tembok: gumpalan voxel hijau, bergoyang pelan (deterministic). */
const Foliage: React.FC<{pos: V3; seed: number; n?: number; spread?: number}> = ({pos, seed, n = 14, spread = 1.4}) => {
  const {t} = useSceneTime();
  const leaf = tex.leaf();
  const blobs = useMemo(() => {
    const r = rng(seed);
    return Array.from({length: n}, () => ({
      p: [(r() - 0.5) * spread, r() * 0.9, (r() - 0.5) * 0.5] as V3,
      s: [0.22 + r() * 0.25, 0.1 + r() * 0.14, 0.22 + r() * 0.2] as V3,
      ph: r() * 6,
    }));
  }, [seed, n, spread]);
  return (
    <group position={pos}>
      {blobs.map((b, i) => (
        <Box
          key={i}
          size={b.s}
          pos={[b.p[0] + Math.sin(t * 1.1 + b.ph) * 0.02, b.p[1], b.p[2]]}
          rot={[0, 0, wave(t * 0.6, b.ph) * 0.06]}
          map={leaf}
          color="#7cc25c"
        />
      ))}
      <Box size={[0.07, 1.2, 0.07]} pos={[0, -0.3, 0]} color="#6b4a2d" />
    </group>
  );
};

const Brick: React.FC = () => {
  const bricks = tex.brick(12, 3);
  const r = useMemo(() => rng(5), []);
  const crown = useMemo(
    () => Array.from({length: 26}, (_, i) => ({x: -7.6 + i * 0.6 + r() * 0.2, h: 0.1 + r() * 0.28, skip: r() > 0.8})),
    [r],
  );
  return (
    <group>
      <Box size={[18, 2.3, 0.3]} pos={[0, 1.15, -5.2]} map={bricks} color="#e0a58c" />
      {crown.map((c, i) =>
        c.skip ? null : <Box key={i} size={[0.45, c.h, 0.3]} pos={[c.x, 2.3 + c.h / 2, -5.2]} map={bricks} color="#d89a80" />,
      )}
      {/* pilar beton */}
      {[-3.3, 1.9, 5.4].map((x) => (
        <Box key={x} size={[0.38, 2.7, 0.42]} pos={[x, 1.35, -5.18]} color="#b9bbb6" map={tex.concrete(1, 3)} />
      ))}
      {/* bayangan pohon diagonal di dinding */}
      {[-2.2, -0.9, 0.4, 1.4, 2.7].map((x, i) => (
        <Box key={x} size={[0.28, 2.3, 0.01]} pos={[x + 0.2 * i, 1.1, -5.03]} rot={[0, 0, 0.22 + i * 0.03]} color="#2a1a14" opacity={0.28} shadow={false} />
      ))}
    </group>
  );
};

export const Environment: React.FC = () => {
  const mattress = tex.mattress(1, 7);
  const board = tex.board(1, 1);
  const cream = tex.cream(5, 2);
  const concrete = tex.concrete(4, 1);
  const tin = tex.tin(8, 1);
  return (
    <group>
      {/* ===== tanah & lantai ===== */}
      <Box size={[22, 0.2, 5.4]} pos={[0, -0.1, -4.7]} map={tex.dirt(16, 8)} color="#c9a07c" shadow={false} />
      <Box size={[22, 0.2, 5.6]} pos={[0, -0.1, 3.4]} map={tex.dirt(16, 6)} color="#c9a07c" shadow={false} />
      <Box size={[7.2, 0.1, 4.9]} pos={[0.4, -0.05, 0.55]} map={tex.tile(14, 10)} color="#ffffff" shadow={false} />
      <Box size={[7.4, 0.1, 0.28]} pos={[0.4, 0.0, -2.04]} map={concrete} color="#b4b6b1" />
      {/* ===== tembok bata & sekitarnya ===== */}
      <Brick />
      <Foliage pos={[-3.0, 2.7, -5.9]} seed={1} />
      <Foliage pos={[-0.6, 2.9, -6.0]} seed={2} n={16} />
      <Foliage pos={[2.8, 2.6, -5.9]} seed={3} />
      <Foliage pos={[4.8, 2.5, -5.8]} seed={4} n={10} />
      <Box size={[16, 0.012, 0.012]} pos={[0, 3.0, -5.5]} color="#222" shadow={false} />
      <Box size={[4.5, 1.6, 0.3]} pos={[-5.5, 3.1, -9]} color="#b4573a" />
      <Box size={[22, 14, 0.2]} pos={[0, 5, -12]} color="#bcd9ef" shadow={false} />
      {/* papan abu-abu bersandar di tembok + poster merah + benda biru */}
      {[0.1, 0.78, 1.45, 2.1].map((x, i) => (
        <Box key={x} size={[0.62, 1.25 - i * 0.12, 0.05]} pos={[x + 0.2, (1.25 - i * 0.12) / 2 + 0.03, -4.85 + i * 0.03]} rot={[-0.1, 0, i % 2 ? 0.04 : -0.03]} map={board} color="#bfc3c1" />
      ))}
      <Box size={[0.5, 0.38, 0.03]} pos={[1.3, 0.38, -4.35]} rot={[-0.35, 0.1, 0.05]} color="#c4262b" />
      <Box size={[0.34, 0.14, 0.032]} pos={[1.3, 0.38, -4.33]} rot={[-0.35, 0.1, 0.05]} color="#161616" shadow={false} />
      <Box size={[0.09, 0.45, 0.07]} pos={[-0.7, 0.25, -4.5]} color="#2d5fd0" />
      <Cyl r={0.05} h={0.22} pos={[0.75, 0.12, -3.7]} color="#b9a37e" opacity={0.9} segments={6} />
      {/* ===== kasur memanjang di samping meja + bantal biru ===== */}
      <Box size={[0.8, 0.14, 5.1]} pos={[0.9, 0.07, -0.05]} map={mattress} color="#ffffff" />
      <Box size={[0.52, 0.12, 0.34]} pos={[0.85, 0.2, -2.4]} rot={[0, 0.1, 0]} map={tex.blueCloth()} color="#8fa2e0" />
      <Box size={[0.5, 0.06, 0.4]} pos={[0.8, 0.17, -0.2]} rot={[0, 0.3, 0]} map={tex.blueCloth()} color="#7c90d4" rough={1} />
      <Contact size={[1.3, 5.6]} pos={[0.9, 0.003, -0.05]} opacity={0.2} />
      {/* ===== bucket, sandal, benda biru di halaman ===== */}
      <group position={[-0.4, 0, -3.0]}>
        <Cyl r={0.18} h={0.3} pos={[0, 0.15, 0]} color="#e6e2d6" segments={10} />
        <Cyl r={0.15} h={0.02} pos={[0, 0.3, 0]} color="#7a6f60" segments={10} />
        <Box size={[0.1, 0.07, 0.08]} pos={[0.04, 0.32, 0.02]} rot={[0, 0.5, 0.3]} color="#a79d8c" />
        <Contact size={[0.6, 0.6]} pos={[0, 0.003, 0]} />
      </group>
      <Box size={[0.07, 0.15, 0.07]} pos={[0.1, 0.075, -3.8]} color="#2e5bdd" />
      {[0, 1].map((i) => (
        <Box key={i} size={[0.1, 0.035, 0.27]} pos={[-0.95 + i * 0.16, 0.045, -1.68 - i * 0.04]} rot={[0, 0.25 - i * 0.2, 0]} color="#16161a" rough={0.5} />
      ))}
      <Box size={[0.2, 0.005, 0.02]} pos={[-0.3, 0.003, -2.7]} rot={[0, 0.8, 0]} color="#b5b0a2" shadow={false} />
      {/* ===== tiang: putih (pipa), merah muda di kiri & dekat B ===== */}
      <Cyl r={0.06} h={2.7} pos={[-1.95, 1.35, -1.9]} color="#f1f1ee" segments={10} />
      <Box size={[0.14, 2.7, 0.14]} pos={[-1.5, 1.35, 0.3]} color={PINK} />
      <Box size={[0.14, 2.7, 0.14]} pos={[1.4, 1.35, 2.75]} color={PINK} />
      <Box size={[3.0, 0.1, 0.1]} pos={[0, 2.62, 2.75]} color={PINK} />
      <Box size={[0.1, 0.1, 3.4]} pos={[1.4, 2.62, 1.3]} color={PINK} />
      {/* ===== atap seng hanya di atas area B (teduh) ===== */}
      <Box size={[6.4, 0.06, 2.4]} pos={[0.6, 2.72, 2.35]} rot={[0.04, 0, 0]} map={tin} color="#9aa3a1" />
      {/* ===== dinding selatan: rumah (krem) + bedeng seng ===== */}
      <Box size={[5.0, 2.7, 0.2]} pos={[-1.6, 1.35, 3.05]} map={cream} color="#ffffff" />
      <Box size={[0.95, 1.1, 0.06]} pos={[-0.55, 1.55, 2.93]} color="#0c0d0f" rough={0.2} />
      <Box size={[1.05, 0.06, 0.1]} pos={[-0.55, 2.13, 2.92]} color="#7b4a2e" />
      <Box size={[1.05, 0.06, 0.1]} pos={[-0.55, 0.97, 2.92]} color="#7b4a2e" />
      {Array.from({length: 7}, (_, i) => (
        <Box key={i} size={[0.46, 0.035, 0.05]} pos={[-0.1, 1.05 + i * 0.16, 2.88]} rot={[0.55, 0, 0]} color="#a8472f" />
      ))}
      <Cyl r={0.24} h={0.06} pos={[-1.5, 2.25, 2.92]} rot={[Math.PI / 2, 0, 0]} color="#2c2f33" segments={12} />
      <Cyl r={0.17} h={0.07} pos={[-1.5, 2.25, 2.9]} rot={[Math.PI / 2, 0, 0]} color="#0d0e10" segments={12} />
      <Box size={[3.4, 1.35, 0.2]} pos={[2.6, 0.68, 3.05]} map={concrete} color="#e5e7e3" />
      <Box size={[3.4, 0.07, 0.22]} pos={[2.6, 1.36, 3.05]} color="#2f6dc4" />
      <Box size={[3.4, 1.3, 0.12]} pos={[2.6, 2.05, 3.05]} map={tin} color="#9aa3a1" />
      <Box size={[1.9, 0.035, 0.035]} pos={[2.4, 1.1, 2.93]} rot={[0, 0, 0.06]} color="#101010" />
      <Box size={[0.035, 1.1, 0.035]} pos={[2.1, 0.8, 2.93]} color="#101010" />
      <Cyl r={0.22} h={0.06} pos={[2.35, 2.05, 2.98]} rot={[Math.PI / 2, 0, 0]} color="#2b3036" segments={12} />
      <Cyl r={0.15} h={0.07} pos={[2.35, 2.05, 2.97]} rot={[Math.PI / 2, 0, 0]} color="#8fb4c8" segments={12} />
      {/* helm putih + kaca bulat di tiang dekat B */}
      <group position={[1.33, 1.9, 2.58]}>
        <Box size={[0.26, 0.2, 0.3]} color="#f4f4f2" rough={0.35} />
        <Box size={[0.22, 0.08, 0.02]} pos={[0, -0.02, 0.15]} color="#1a1c20" rough={0.2} shadow={false} />
      </group>
      <Cyl r={0.09} h={0.03} pos={[1.15, 2.15, 2.95]} rot={[Math.PI / 2, 0, 0]} color="#9db6c4" segments={12} />
      {/* tas punggung hitam di lantai dekat B */}
      <group position={[1.95, 0, 2.3]} rotation={[0, 0.5, 0]}>
        <Box size={[0.36, 0.42, 0.2]} pos={[0, 0.21, 0]} color="#17171a" rough={0.7} />
        <Box size={[0.24, 0.2, 0.06]} pos={[0, 0.2, 0.12]} color="#101012" />
        <Box size={[0.06, 0.1, 0.01]} pos={[0.08, 0.28, 0.155]} color="#e8e8e8" shadow={false} />
        <Contact size={[0.6, 0.5]} pos={[0, 0.003, 0]} />
      </group>
      {/* tiang bambu / batang di sisi barat */}
      <Cyl r={0.05} h={2.6} pos={[-2.4, 1.3, -1.2]} color="#a98f5a" segments={6} />
    </group>
  );
};
