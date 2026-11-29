import React from 'react';
import {Box, Cyl} from '../lib/voxel';
import type {V3} from '../lib/anim';

const T = 0.75; // tinggi permukaan meja
const S = 0.3; // tinggi rak bawah

const PCB: React.FC<{pos: V3; rotY?: number; color?: string; w?: number; d?: number}> = ({pos, rotY = 0, color = '#1f7a3d', w = 0.1, d = 0.07}) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    <Box size={[w, 0.008, d]} pos={[0, 0.004, 0]} color={color} />
    <Box size={[0.03, 0.01, 0.03]} pos={[-w / 4, 0.013, 0]} color="#16161a" />
    <Box size={[0.02, 0.008, 0.012]} pos={[w / 5, 0.012, d / 5]} color="#16161a" />
    <Box size={[0.012, 0.012, 0.012]} pos={[w / 3, 0.014, -d / 4]} color="#c8c8cc" metal={0.5} />
    <Box size={[0.03, 0.003, 0.006]} pos={[0, 0.0095, d / 2 - 0.007]} color="#d9b84a" shadow={false} />
    <Box size={[0.006, 0.006, 0.006]} pos={[-w / 3, 0.011, d / 3]} color="#e33" emissive="#a11" emissiveIntensity={0.6} shadow={false} />
  </group>
);

const IC: React.FC<{pos: V3; rotY?: number}> = ({pos, rotY = 0}) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    <Box size={[0.02, 0.007, 0.012]} pos={[0, 0.0035, 0]} color="#121214" />
    {[-0.008, -0.003, 0.003, 0.008].flatMap((x) =>
      [-1, 1].map((s) => <Box key={`${x}${s}`} size={[0.002, 0.002, 0.004]} pos={[x, 0.001, s * 0.008]} color="#b8b8be" shadow={false} />),
    )}
  </group>
);

const Resistor: React.FC<{pos: V3; rotY?: number}> = ({pos, rotY = 0}) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    <Box size={[0.03, 0.002, 0.002]} pos={[0, 0.002, 0]} color="#b8b8be" shadow={false} />
    <Box size={[0.016, 0.006, 0.006]} pos={[0, 0.004, 0]} color="#d8c39a" />
    {[-0.005, -0.001, 0.003].map((x, i) => (
      <Box key={x} size={[0.002, 0.0065, 0.0065]} pos={[x, 0.004, 0]} color={['#b5321f', '#222', '#d9a21b'][i]} shadow={false} />
    ))}
  </group>
);

const Capacitor: React.FC<{pos: V3; color?: string}> = ({pos, color = '#1c3f8a'}) => (
  <group position={pos}>
    <Cyl r={0.008} h={0.018} pos={[0, 0.009, 0]} color={color} />
    <Box size={[0.004, 0.0185, 0.003]} pos={[0.006, 0.009, 0]} color="#d7d7da" shadow={false} />
  </group>
);

const Jumper: React.FC<{pos: V3; rotY?: number}> = ({pos, rotY = 0}) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    {['#e53935', '#fdd835', '#43a047', '#1e88e5', '#fb8c00', '#8e24aa'].map((c, i) => (
      <group key={c}>
        <Box size={[0.07, 0.004, 0.004]} pos={[0.0, 0.002 + (i % 2) * 0.004, (i - 2.5) * 0.005]} color={c} shadow={false} />
        <Box size={[0.012, 0.01, 0.006]} pos={[0.04, 0.005, (i - 2.5) * 0.005]} color="#181818" shadow={false} />
      </group>
    ))}
  </group>
);

const Cable: React.FC<{pos: V3; rotY?: number; color?: string; len?: number}> = ({pos, rotY = 0, color = '#f2f2f2', len = 0.32}) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    {Array.from({length: 8}, (_, i) => (
      <Box
        key={i}
        size={[len / 8, 0.006, 0.006]}
        pos={[(i - 3.5) * (len / 8), 0.003, Math.sin(i * 0.9) * 0.025]}
        rot={[0, Math.cos(i * 0.9) * 0.4, 0]}
        color={color}
        shadow={false}
      />
    ))}
    <Box size={[0.016, 0.008, 0.012]} pos={[-len / 2 - 0.008, 0.004, 0]} color="#bcbcc2" metal={0.5} shadow={false} />
  </group>
);

const Adapter: React.FC<{pos: V3; rotY?: number; color?: string}> = ({pos, rotY = 0, color = '#121214'}) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    <Box size={[0.08, 0.03, 0.045]} pos={[0, 0.015, 0]} color={color} />
    <Box size={[0.004, 0.003, 0.012]} pos={[0.042, 0.015, 0.008]} color="#c0c0c6" metal={0.6} shadow={false} />
    <Box size={[0.004, 0.003, 0.012]} pos={[0.042, 0.015, -0.008]} color="#c0c0c6" metal={0.6} shadow={false} />
  </group>
);

const Charger: React.FC<{pos: V3; rotY?: number}> = ({pos, rotY = 0}) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    <Box size={[0.034, 0.034, 0.034]} pos={[0, 0.017, 0]} color="#f4f4f5" />
    <Box size={[0.003, 0.012, 0.003]} pos={[0.008, 0.017, 0.018]} color="#c8c8cc" metal={0.6} shadow={false} />
    <Box size={[0.003, 0.012, 0.003]} pos={[-0.008, 0.017, 0.018]} color="#c8c8cc" metal={0.6} shadow={false} />
  </group>
);

const Module: React.FC<{pos: V3; rotY?: number; color?: string}> = ({pos, rotY = 0, color = '#1766c9'}) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    <Box size={[0.045, 0.006, 0.03]} pos={[0, 0.003, 0]} color={color} />
    <Box size={[0.012, 0.008, 0.012]} pos={[0.01, 0.01, 0]} color="#111" />
    <Box size={[0.006, 0.005, 0.006]} pos={[-0.012, 0.0085, 0.008]} color="#3f3" emissive="#1a1" emissiveIntensity={0.7} shadow={false} />
    <Box size={[0.03, 0.006, 0.004]} pos={[0, 0.009, -0.012]} color="#1c1c1c" shadow={false} />
  </group>
);

const TerminalBlock: React.FC<{pos: V3; rotY?: number}> = ({pos, rotY = 0}) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    <Box size={[0.06, 0.02, 0.02]} pos={[0, 0.01, 0]} color="#2f9e44" />
    {[-0.02, 0, 0.02].map((x) => (
      <Box key={x} size={[0.012, 0.004, 0.012]} pos={[x, 0.021, 0]} color="#c9c9cf" metal={0.6} shadow={false} />
    ))}
  </group>
);

const PowerStrip: React.FC<{pos: V3; rotY?: number}> = ({pos, rotY = 0}) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    <Box size={[0.3, 0.04, 0.075]} pos={[0, 0.02, 0]} color="#ececec" />
    {[-0.1, -0.03, 0.04, 0.11].map((x) => (
      <Box key={x} size={[0.045, 0.002, 0.03]} pos={[x, 0.041, 0]} color="#d0d0d0" shadow={false} />
    ))}
    <Box size={[0.03, 0.003, 0.012]} pos={[0.13, 0.041, 0.025]} color="#e53935" emissive="#a22" shadow={false} />
    <Box size={[0.2, 0.01, 0.012]} pos={[0.24, 0.005, 0.02]} rot={[0, 0.3, 0]} color="#111" shadow={false} />
  </group>
);

const TapeRoll: React.FC<{pos: V3}> = ({pos}) => (
  <group position={pos}>
    <Cyl r={0.04} h={0.025} pos={[0, 0.0125, 0]} color="#f2f2f2" segments={10} />
    <Cyl r={0.026} h={0.027} pos={[0, 0.0125, 0]} color="#8a6a45" segments={10} />
  </group>
);

/** Perlengkapan elektronik: padat, beda bentuk & warna, tersebar di meja atas dan rak bawah. */
export const ElectronicComponents: React.FC = () => (
  <group>
    {/* ===== permukaan meja (y = T) ===== */}
    <PCB pos={[-0.22, T, -0.95]} rotY={0.4} />
    <PCB pos={[0.12, T, -0.35]} rotY={-0.6} color="#a52a2a" w={0.08} d={0.06} />
    <PCB pos={[-0.2, T, 0.25]} rotY={0.9} color="#1a5fb4" w={0.07} d={0.05} />
    <IC pos={[-0.05, T, -0.7]} rotY={0.3} />
    <IC pos={[0.17, T, 0.05]} />
    <IC pos={[-0.28, T, 0.7]} rotY={1.2} />
    <Resistor pos={[0.05, T, -0.6]} rotY={0.5} />
    <Resistor pos={[-0.15, T, -0.2]} rotY={2.0} />
    <Resistor pos={[0.2, T, 0.55]} rotY={0.1} />
    <Resistor pos={[-0.3, T, 1.0]} rotY={1.0} />
    <Capacitor pos={[0.0, T, -0.15]} />
    <Capacitor pos={[0.22, T, 0.25]} color="#222" />
    <Capacitor pos={[-0.32, T, 0.45]} color="#a62020" />
    <Jumper pos={[-0.02, T, 0.55]} rotY={0.8} />
    <Jumper pos={[0.14, T, -1.0]} rotY={-0.3} />
    <Cable pos={[0.05, T, 0.12]} rotY={1.4} color="#f2f2f2" />
    <Cable pos={[-0.12, T, -0.5]} rotY={0.3} color="#202020" len={0.4} />
    <Adapter pos={[0.18, T, -0.8]} rotY={0.4} />
    <Adapter pos={[-0.3, T, 0.1]} rotY={-0.5} color="#2a2a2e" />
    <Charger pos={[-0.12, T, 0.95]} rotY={0.6} />
    <Charger pos={[0.2, T, 0.9]} />
    <Module pos={[0.0, T, 0.4]} rotY={0.7} />
    <Module pos={[-0.25, T, -0.55]} rotY={2.2} color="#c9302c" />
    <Module pos={[0.15, T, 1.3]} rotY={0.2} color="#1a9e7a" />
    <TerminalBlock pos={[0.1, T, -0.05]} rotY={0.5} />
    <TerminalBlock pos={[-0.32, T, -1.25]} rotY={1.5} />
    <TapeRoll pos={[0.08, T, 0.78]} />
    {/* ===== rak bawah (y = S + 0.0175) ===== */}
    <PowerStrip pos={[-0.05, S + 0.0175, 0.2]} rotY={0.1} />
    <PowerStrip pos={[0.05, S + 0.0175, -1.1]} rotY={0.5} />
    <Cable pos={[-0.15, S + 0.0175, 0.8]} rotY={0.7} color="#202020" len={0.5} />
    <Cable pos={[0.1, S + 0.0175, -0.4]} rotY={-0.4} color="#d8d8d8" len={0.45} />
    <Adapter pos={[0.0, S + 0.0175, 0.95]} rotY={0.3} />
    <PCB pos={[-0.1, S + 0.0175, -0.7]} rotY={0.2} color="#1f7a3d" w={0.14} d={0.1} />
    <TapeRoll pos={[0.12, S + 0.0175, 0.45]} />
  </group>
);
