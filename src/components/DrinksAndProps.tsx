import React from 'react';
import {Box, Cyl, Contact} from '../lib/voxel';
import {rng, V3} from '../lib/anim';

const T = 0.75;
const S = 0.3;
const SH = S + 0.0175;

const PlasticCup: React.FC<{pos: V3; liquid: string; h?: number; r?: number; level?: number; straw?: string; lid?: boolean}> = ({
  pos,
  liquid,
  h = 0.13,
  r = 0.034,
  level = 0.7,
  straw = '#e8e8e8',
  lid = true,
}) => (
  <group position={pos}>
    <Cyl r={r} h={h} pos={[0, h / 2, 0]} color="#dfeef2" opacity={0.35} segments={10} />
    <Cyl r={r * 0.94} h={h * level} pos={[0, (h * level) / 2, 0]} color={liquid} opacity={0.92} segments={10} />
    {/* es batu */}
    <Box size={[0.016, 0.016, 0.016]} pos={[0.008, h * level - 0.01, 0.004]} rot={[0.3, 0.5, 0.2]} color="#f1fbff" opacity={0.7} shadow={false} />
    {lid && <Cyl r={r + 0.003} h={0.008} pos={[0, h + 0.004, 0]} color="#f3f6f7" segments={10} />}
    <Box size={[0.006, h * 0.75, 0.006]} pos={[0.01, h * 0.62, 0.006]} rot={[0.12, 0, -0.15]} color={straw} shadow={false} />
  </group>
);

const Bottle: React.FC<{pos: V3}> = ({pos}) => (
  <group position={pos}>
    <Cyl r={0.032} h={0.2} pos={[0, 0.1, 0]} color="#e6f3f7" opacity={0.4} segments={10} />
    <Cyl r={0.03} h={0.12} pos={[0, 0.06, 0]} color="#bfe3f0" opacity={0.7} segments={10} />
    <Cyl r={0.013} h={0.03} pos={[0, 0.215, 0]} color="#e6f3f7" opacity={0.5} segments={8} />
    <Cyl r={0.015} h={0.016} pos={[0, 0.238, 0]} color="#1565c0" segments={8} />
  </group>
);

const Jar: React.FC<{pos: V3}> = ({pos}) => (
  <group position={pos}>
    <Cyl r={0.04} h={0.09} pos={[0, 0.045, 0]} color="#e4f0f0" opacity={0.4} segments={10} />
    <Cyl r={0.042} h={0.014} pos={[0, 0.097, 0]} color="#f57c00" segments={10} />
    <Box size={[0.02, 0.02, 0.02]} pos={[0, 0.025, 0]} color="#7b5b3a" shadow={false} />
  </group>
);

const Plate: React.FC<{pos: V3; r?: number; deep?: boolean}> = ({pos, r = 0.07, deep = false}) => (
  <group position={pos}>
    <Cyl r={r} h={deep ? 0.04 : 0.012} pos={[0, deep ? 0.02 : 0.006, 0]} color="#f5f3ec" segments={12} />
    <Cyl r={r * 0.78} h={0.004} pos={[0, deep ? 0.04 : 0.013, 0]} color="#d9d4c5" segments={12} />
    <Box size={[0.03, 0.012, 0.022]} pos={[0.01, deep ? 0.044 : 0.018, 0]} rot={[0, 0.5, 0]} color="#c9873c" shadow={false} />
  </group>
);

const Wrapper: React.FC<{pos: V3; rotY?: number; a: string; b: string; w?: number; d?: number}> = ({pos, rotY = 0, a, b, w = 0.07, d = 0.045}) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    <Box size={[w, 0.008, d]} pos={[0, 0.004, 0]} color={a} shadow={false} />
    <Box size={[w * 0.5, 0.0085, d * 0.6]} pos={[0, 0.0043, 0]} color={b} shadow={false} />
    <Box size={[w * 0.15, 0.014, d]} pos={[w * 0.5, 0.007, 0]} rot={[0, 0, 0.2]} color={a} shadow={false} />
  </group>
);

/** Kantong plastik merah: gumpalan balok tidak beraturan, seed tetap. */
const RedBag: React.FC<{pos: V3; scale?: number}> = ({pos, scale = 1}) => {
  const r = rng(77);
  const blobs = Array.from({length: 11}, () => ({
    p: [(r() - 0.5) * 0.12, r() * 0.07, (r() - 0.5) * 0.1] as V3,
    s: [0.04 + r() * 0.06, 0.03 + r() * 0.05, 0.04 + r() * 0.06] as V3,
    rot: [r() * 1.2, r() * 3, r() * 1.2] as V3,
    c: ['#d62828', '#b81f1f', '#e84545', '#a31616'][Math.floor(r() * 4)],
  }));
  return (
    <group position={pos} scale={scale}>
      {blobs.map((b, i) => (
        <Box key={i} size={b.s} pos={[b.p[0], b.p[1] + b.s[1] / 2, b.p[2]]} rot={b.rot} color={b.c} rough={0.4} />
      ))}
    </group>
  );
};

const Phone: React.FC<{pos: V3; rotY?: number; screen?: boolean}> = ({pos, rotY = 0, screen = false}) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    <Box size={[0.07, 0.008, 0.145]} pos={[0, 0.004, 0]} color="#0e0e10" rough={0.3} metal={0.3} />
    {screen && <Box size={[0.062, 0.001, 0.13]} pos={[0, 0.0085, 0]} color="#27303a" rough={0.1} shadow={false} />}
  </group>
);

const Mouse: React.FC<{pos: V3; rotY?: number}> = ({pos, rotY = 0}) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    <Box size={[0.06, 0.03, 0.105]} pos={[0, 0.015, 0]} color="#17181b" rough={0.4} />
    <Box size={[0.056, 0.002, 0.003]} pos={[0, 0.031, -0.01]} color="#050505" shadow={false} />
    <Box size={[0.006, 0.003, 0.02]} pos={[0, 0.032, -0.025]} color="#3a8fe0" emissive="#1a5fb0" shadow={false} />
  </group>
);

const BlueGadget: React.FC<{pos: V3}> = ({pos}) => (
  <group position={pos}>
    <Box size={[0.045, 0.03, 0.03]} pos={[0, 0.015, 0]} color="#1d9bd1" />
    <Box size={[0.02, 0.012, 0.004]} pos={[0, 0.02, 0.016]} color="#0b3c5d" shadow={false} />
  </group>
);

/** Minuman, wadah, bungkus, kantong plastik merah, HP, mouse, kain: kepadatan properti meja. */
export const DrinksAndProps: React.FC = () => (
  <group>
    {/* ===== atas meja ===== */}
    <PlasticCup pos={[0.2, T, 0.38]} liquid="#7a4b2a" straw="#f2f2f2" />
    <PlasticCup pos={[-0.27, T, 0.12]} liquid="#d9bf94" h={0.12} straw="#3aa655" />
    <PlasticCup pos={[0.22, T, 1.18]} liquid="#7fbf6a" h={0.16} r={0.032} level={0.6} straw="#f5f5f5" />
    <PlasticCup pos={[-0.22, T, 0.85]} liquid="#a8642f" h={0.1} r={0.036} level={0.5} lid={false} straw="#e53935" />
    <PlasticCup pos={[0.18, T, -1.05]} liquid="#c9a679" h={0.11} straw="#fdd835" />
    <Bottle pos={[-0.3, T, 1.1]} />
    <Bottle pos={[0.25, T, -0.15]} />
    <Jar pos={[-0.3, T, 1.45]} />
    <Jar pos={[-0.12, T, 1.5]} />
    <Plate pos={[0.0, T, 0.0]} r={0.075} />
    <Plate pos={[-0.18, T, -0.35]} r={0.06} deep />
    <Wrapper pos={[-0.2, T, 0.55]} rotY={0.6} a="#f1c40f" b="#e74c3c" />
    <Wrapper pos={[0.0, T, -0.9]} rotY={-0.5} a="#2980b9" b="#ecf0f1" />
    <Wrapper pos={[0.22, T, 0.78]} rotY={1.0} a="#27ae60" b="#f5f5f5" w={0.06} d={0.04} />
    <RedBag pos={[0.14, T, 0.62]} />
    <Phone pos={[0.2, T, -0.45]} rotY={0.3} screen />
    <BlueGadget pos={[-0.3, T, -0.9]} />
    <BlueGadget pos={[0.28, T, 0.55]} />
    {/* korek, bungkus rokok, kartu */}
    <Box size={[0.02, 0.012, 0.045]} pos={[-0.3, T + 0.006, -0.3]} rot={[0, 0.4, 0]} color="#3fae49" />
    <Box size={[0.05, 0.02, 0.08]} pos={[0.1, T + 0.01, -1.2]} rot={[0, -0.3, 0]} color="#c0392b" />
    <Box size={[0.047, 0.004, 0.06]} pos={[0.1, T + 0.022, -1.2]} rot={[0, -0.3, 0]} color="#f2f2f2" shadow={false} />
    <Box size={[0.06, 0.01, 0.085]} pos={[-0.05, T + 0.005, 0.28]} rot={[0, 0.8, 0]} color="#e9d8a6" />
    {/* ujung jauh: kartu putih berdiri, kotak snack merah muda-kuning, tiang lampu */}
    <Box size={[0.07, 0.1, 0.008]} pos={[-0.2, T + 0.05, 1.33]} rot={[0, 0.2, 0]} color="#f4f4f1" />
    <Box size={[0.08, 0.1, 0.06]} pos={[0.02, T + 0.05, 1.42]} color="#e86f9a" />
    <Box size={[0.06, 0.04, 0.003]} pos={[0.02, T + 0.06, 1.452]} color="#f7d44a" shadow={false} />
    <Box size={[0.012, 0.42, 0.012]} pos={[0.29, T + 0.21, 1.52]} color="#141414" />
    <Box size={[0.18, 0.012, 0.012]} pos={[0.29, T + 0.4, 1.52]} color="#141414" />
    <Box size={[0.012, 0.06, 0.012]} pos={[0.29, T + 0.36, 1.52]} color="#141414" />
    <Box size={[0.07, 0.03, 0.09]} pos={[0.12, T + 0.015, 1.5]} color="#ff8a1f" />
    {/* ===== rak bawah ===== */}
    <group position={[-0.05, SH, -1.45]}>
      <Box size={[0.32, 0.012, 0.26]} pos={[0, 0.006, 0]} rot={[0, 0.1, 0]} color="#f06fa6" rough={1} />
      <Phone pos={[0.07, 0.012, 0.0]} rotY={0.2} screen />
      <Mouse pos={[-0.09, 0.012, 0.03]} rotY={-0.3} />
    </group>
    {/* kain putih menggantung / tergeletak di rak bawah */}
    {[0, 1, 2, 3, 4].map((i) => (
      <Box key={i} size={[0.22 - i * 0.02, 0.03 + (i % 2) * 0.02, 0.2]} pos={[-0.02 + i * 0.01, SH + 0.025 + i * 0.012, -0.85 + i * 0.05]} rot={[0, i * 0.4, (i % 2) * 0.15]} color="#f3f1ea" rough={1} />
    ))}
    <Box size={[0.2, 0.02, 0.16]} pos={[-0.05, SH + 0.012, 0.6]} rot={[0, 0.7, 0]} color="#e9e6dc" rough={1} />
    {/* ===== lantai: kantong kuning dengan dua gelas kecil ===== */}
    <group position={[-1.0, 0, 0.3]}>
      <Box size={[0.3, 0.012, 0.26]} pos={[0, 0.006, 0]} rot={[0, 0.5, 0]} color="#e8b923" rough={0.5} />
      <Box size={[0.1, 0.06, 0.08]} pos={[-0.05, 0.04, 0.02]} rot={[0.2, 0.5, 0.1]} color="#f2c744" rough={0.5} />
      <Cyl r={0.025} h={0.05} pos={[0.06, 0.037, -0.04]} color="#eaf4f6" opacity={0.5} />
      <Cyl r={0.025} h={0.05} pos={[0.1, 0.037, 0.05]} color="#eaf4f6" opacity={0.5} />
      <Contact size={[0.4, 0.35]} pos={[0, 0.002, 0]} opacity={0.2} />
    </group>
  </group>
);
