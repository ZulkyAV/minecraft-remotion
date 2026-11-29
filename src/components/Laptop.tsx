import React, {useMemo} from 'react';
import {Box} from '../lib/voxel';
import {rng, V3} from '../lib/anim';
import {tex} from '../lib/textures';

type Props = {
  pos: V3;
  /** rotasi Y; pengguna berada di sisi +z lokal. */
  rotY: number;
  open?: boolean;
  /** sudut layar terbuka (rad dari tegak), kira-kira 0.35 = agak ke belakang */
  tilt?: number;
  scale?: number;
  bodyColor?: string;
  /** stiker segitiga kuning ala laptop gaming di rekaman */
  warningSticker?: boolean;
  stickers?: string[];
};

const ROWS = 5;
const COLS = 14;

/** Laptop voxel 2.5D: engsel, keyboard tombol satu-satu, touchpad, layar dengan pantulan. */
export const Laptop: React.FC<Props> = ({
  pos,
  rotY,
  open = true,
  tilt = 0.38,
  scale = 1,
  bodyColor = '#1a1b1e',
  warningSticker = false,
  stickers = [],
}) => {
  const W = 0.38;
  const D = 0.26;
  const H = 0.022;
  const keys = useMemo(() => {
    const r = rng(11);
    const out: {x: number; z: number; w: number; c: string}[] = [];
    for (let row = 0; row < ROWS; row++)
      for (let col = 0; col < COLS; col++) {
        const wide = row === ROWS - 1 && col > 3 && col < 9;
        if (row === ROWS - 1 && col > 3 && col < 9 && col !== 4) continue;
        out.push({
          x: -W / 2 + 0.018 + col * ((W - 0.036) / COLS) + (wide ? 0.05 : 0),
          z: -D / 2 + 0.03 + row * 0.03,
          w: wide ? 0.11 : (W - 0.036) / COLS - 0.004,
          c: r() > 0.88 ? '#3d3f45' : '#2b2d32',
        });
      }
    return out;
  }, []);
  const screenMap = tex.screenReflection();
  const hingeZ = -D / 2;
  return (
    <group position={pos} rotation={[0, rotY, 0]} scale={scale}>
      {/* base */}
      <Box size={[W, H, D]} pos={[0, H / 2, 0]} color={bodyColor} rough={0.55} metal={0.2} />
      {open ? (
        <>
          {keys.map((k, i) => (
            <Box key={i} size={[k.w, 0.008, 0.024]} pos={[k.x + k.w / 2, H + 0.004, k.z]} color={k.c} shadow={false} />
          ))}
          <Box size={[0.1, 0.002, 0.065]} pos={[0, H + 0.001, D / 2 - 0.05]} color="#24262a" shadow={false} />
          {warningSticker && (
            <Box size={[0.026, 0.002, 0.026]} pos={[W / 2 - 0.035, H + 0.002, D / 2 - 0.03]} rot={[0, 0.5, 0]} color="#f2c21b" shadow={false} />
          )}
          {/* engsel */}
          <Box size={[0.06, 0.016, 0.014]} pos={[-W / 3, H + 0.006, hingeZ]} color="#101113" />
          <Box size={[0.06, 0.016, 0.014]} pos={[W / 3, H + 0.006, hingeZ]} color="#101113" />
          {/* layar */}
          <group position={[0, H + 0.008, hingeZ]} rotation={[Math.PI / 2 - tilt, 0, 0]}>
            <Box size={[W, 0.012, D * 0.95]} pos={[0, 0.006, -D * 0.475]} color={bodyColor} rough={0.5} metal={0.2} />
            <Box size={[W - 0.03, 0.002, D * 0.95 - 0.03]} pos={[0, 0.0125, -D * 0.475]} map={screenMap} color="#9aa7a4" rough={0.15} />
            {stickers.map((c, i) => (
              <Box key={i} size={[0.03, 0.002, 0.02]} pos={[-0.1 + i * 0.07, -0.0005, -0.12]} color={c} shadow={false} />
            ))}
          </group>
        </>
      ) : (
        <Box size={[W, 0.014, D]} pos={[0, H + 0.007, 0]} color={bodyColor} rough={0.5} metal={0.2}>
          <mesh position={[0.1, 0.0075, 0.05]}>
            <planeGeometry args={[0.04, 0.02]} />
            <meshBasicMaterial color="#cfd2d6" />
          </mesh>
        </Box>
      )}
    </group>
  );
};
