import React, {useMemo} from 'react';
import {Box} from '../lib/voxel';
import {rng} from '../lib/anim';
import {tex} from '../lib/textures';

/** Semua sudut dalam radian. Sisi "L" = sisi +x lokal, "R" = sisi -x lokal; badan menghadap +z lokal. */
export type Pose = {
  x: number; y: number; z: number; yaw: number;
  tp: number; ty: number; tr: number; // torso pitch / yaw / roll
  hp: number; hy: number; hr: number; // head pitch / yaw / roll
  lsx: number; lsz: number; lel: number; // lengan kiri: bahu maju, bahu buka, siku
  rsx: number; rsz: number; rel: number;
  lhx: number; lhz: number; lkn: number; // kaki kiri: paha maju, paha buka, lutut
  rhx: number; rhz: number; rkn: number;
  mouth: number; smile: number; blink: number; squint: number;
};

export const POSE_BASE: Pose = {
  x: 0, y: 0, z: 0, yaw: 0,
  tp: 0, ty: 0, tr: 0, hp: 0, hy: 0, hr: 0,
  lsx: 0, lsz: 0.05, lel: 0, rsx: 0, rsz: 0.05, rel: 0,
  lhx: 0, lhz: 0, lkn: 0, rhx: 0, rhz: 0, rkn: 0,
  mouth: 0, smile: 0.3, blink: 0, squint: 0,
};

export type HumanSpec = {
  skin: string; skinDark: string; shirt: string; pants: string; hair: string; shoe: string;
  shorts: boolean; messyHair: boolean; shirtPrint: boolean; braceletLeft: boolean;
  torsoW: number; torsoD: number; armW: number; legW: number;
  seed: number;
};

const HEAD = 0.3;
const TORSO_H = 0.58;
const UPPER = 0.27;
const FORE = 0.27;
const THIGH = 0.38;
const SHIN = 0.38;

const Face: React.FC<{p: Pose; skinDark: string}> = ({p, skinDark}) => {
  const z = HEAD / 2 + 0.004;
  const eyeH = Math.max(0.006, 0.042 * (1 - Math.max(p.blink, p.squint * 0.85)));
  return (
    <group>
      {[-1, 1].map((s) => (
        <group key={s} position={[s * 0.07, 0.015, z]}>
          <Box size={[0.056, eyeH, 0.004]} color="#f1efe8" shadow={false} />
          <Box size={[0.026, eyeH * 0.95, 0.006]} pos={[0, 0, 0.003]} color="#151210" shadow={false} />
          <Box
            size={[0.066, 0.013, 0.006]}
            pos={[0, 0.05 - p.squint * 0.012, 0.002]}
            rot={[0, 0, s * (0.05 + p.squint * 0.1)]}
            color="#14100e"
            shadow={false}
          />
        </group>
      ))}
      <Box size={[0.03, 0.04, 0.012]} pos={[0, -0.03, z - 0.004]} color={skinDark} shadow={false} />
      <group position={[0, -0.088, z]}>
        <Box
          size={[0.08 + 0.05 * p.smile + 0.02 * p.mouth, 0.012 + 0.06 * p.mouth, 0.006]}
          color="#4a1e1e"
          shadow={false}
        />
        {p.mouth > 0.25 && (
          <Box size={[0.07 + 0.04 * p.smile, 0.014, 0.007]} pos={[0, 0.012 + 0.03 * p.mouth, 0.001]} color="#f4f1ea" shadow={false} />
        )}
        {[-1, 1].map((s) => (
          <Box
            key={s}
            size={[0.014, 0.014, 0.006]}
            pos={[s * (0.04 + 0.027 * p.smile + 0.01 * p.mouth), 0.01 * p.smile, 0]}
            color="#4a1e1e"
            shadow={false}
          />
        ))}
      </group>
    </group>
  );
};

const Hair: React.FC<{color: string; messy: boolean; seed: number}> = ({color, messy, seed}) => {
  const tufts = useMemo(() => {
    const r = rng(seed);
    return Array.from({length: messy ? 9 : 4}, () => ({
      x: (r() - 0.5) * HEAD,
      z: (r() - 0.5) * HEAD * 0.9,
      h: 0.03 + r() * 0.05,
      w: 0.04 + r() * 0.05,
      rz: (r() - 0.5) * 0.7,
    }));
  }, [messy, seed]);
  const bangs = useMemo(() => {
    const r = rng(seed + 3);
    return Array.from({length: 5}, (_, i) => ({
      x: -0.12 + i * 0.06,
      h: messy ? 0.03 + r() * 0.07 : 0.035 + r() * 0.02,
    }));
  }, [messy, seed]);
  return (
    <group>
      <Box size={[HEAD + 0.02, 0.07, HEAD + 0.02]} pos={[0, HEAD / 2 + 0.02, 0]} color={color} />
      <Box size={[HEAD + 0.02, 0.2, 0.05]} pos={[0, HEAD / 2 - 0.07, -HEAD / 2 - 0.005]} color={color} />
      {[-1, 1].map((s) => (
        <Box key={s} size={[0.03, 0.12, HEAD * 0.72]} pos={[s * (HEAD / 2 + 0.005), HEAD / 2 - 0.05, -0.03]} color={color} />
      ))}
      {bangs.map((b, i) => (
        <Box key={i} size={[0.065, b.h, 0.03]} pos={[b.x, HEAD / 2 - b.h / 2 + 0.005, HEAD / 2 + 0.008]} color={color} />
      ))}
      {tufts.map((t, i) => (
        <Box key={i} size={[t.w, t.h, t.w]} pos={[t.x, HEAD / 2 + 0.055 + t.h / 2, t.z]} rot={[0, 0, t.rz]} color={color} />
      ))}
    </group>
  );
};

type Props = {
  spec: HumanSpec;
  pose: Pose;
  position: [number, number, number];
  baseYaw: number;
  /** Benda di tangan kanan / kiri (rokok, controller). Dipasang di ujung forearm. */
  handR?: React.ReactNode;
  handL?: React.ReactNode;
  /** tinggi pinggul di atas lantai saat duduk */
  hipHeight?: number;
};

export const MinecraftHuman: React.FC<Props> = ({spec, pose: p, position, baseYaw, handR, handL, hipHeight = 0.2}) => {
  const {torsoW: tw, torsoD: td, armW: aw, legW: lw} = spec;
  const skinMap = tex.skin(spec.skin, spec.skinDark);
  const printMap = spec.shirtPrint ? tex.shirtPrint() : null;

  const renderArm = (side: 1 | -1, sx: number, sz: number, el: number, hand?: React.ReactNode) => (
    <group key={`arm${side}`} position={[side * (tw / 2 + aw / 2 + 0.005), TORSO_H - 0.05, 0]} rotation={[sx, 0, side * sz]}>
      <Box size={[aw + 0.012, 0.17, aw + 0.012]} pos={[0, -0.085, 0]} color={spec.shirt} />
      <Box size={[aw, 0.1, aw]} pos={[0, -0.22, 0]} color={spec.skin} map={skinMap} />
      <group position={[0, -UPPER, 0]} rotation={[el, 0, 0]}>
        <Box size={[aw * 0.94, FORE, aw * 0.94]} pos={[0, -FORE / 2, 0]} color={spec.skin} map={skinMap} />
        {spec.braceletLeft && side === 1 && <Box size={[aw * 0.94 + 0.014, 0.022, aw * 0.94 + 0.014]} pos={[0, -FORE + 0.06, 0]} color="#1b1b1d" />}
        <Box size={[aw, 0.07, aw * 1.05]} pos={[0, -FORE - 0.02, 0]} color={spec.skin} map={skinMap} />
        <group position={[0, -FORE - 0.03, 0]}>{hand}</group>
      </group>
    </group>
  );

  const renderLeg = (side: 1 | -1, hx: number, hz: number, kn: number) => (
    <group key={`leg${side}`} position={[side * (lw / 2 + 0.01), hipHeight, 0]} rotation={[hx, 0, side * hz]}>
      {spec.shorts ? (
        <>
          <Box size={[lw + 0.025, 0.27, lw + 0.025]} pos={[0, -0.135, 0]} color={spec.pants} />
          <Box size={[lw, 0.11, lw]} pos={[0, -0.325, 0]} color={spec.skin} map={skinMap} />
        </>
      ) : (
        <Box size={[lw + 0.01, THIGH, lw + 0.01]} pos={[0, -THIGH / 2, 0]} color={spec.pants} />
      )}
      <group position={[0, -THIGH, 0]} rotation={[kn, 0, 0]}>
        {spec.shorts ? (
          <Box size={[lw * 0.92, SHIN, lw * 0.92]} pos={[0, -SHIN / 2, 0]} color={spec.skin} map={skinMap} />
        ) : (
          <Box size={[lw * 0.95 + 0.01, SHIN, lw * 0.95 + 0.01]} pos={[0, -SHIN / 2, 0]} color={spec.pants} />
        )}
        <Box size={[lw * 0.98, 0.07, 0.25]} pos={[0, -SHIN - 0.02, 0.06]} color={spec.shorts ? spec.skin : spec.skin} map={skinMap} />
      </group>
    </group>
  );

  return (
    <group position={[position[0] + p.x, position[1] + p.y, position[2] + p.z]} rotation={[0, baseYaw + p.yaw, 0]}>
      {/* pinggul + torso */}
      <group position={[0, hipHeight, 0]} rotation={[p.tp, p.ty, p.tr]}>
        <Box size={[tw, TORSO_H, td]} pos={[0, TORSO_H / 2, 0]} color={spec.shirt} />
        {printMap && <Box size={[tw * 0.5, 0.2, 0.006]} pos={[0, TORSO_H * 0.62, td / 2 + 0.003]} map={printMap} shadow={false} />}
        <Box size={[tw * 0.5, 0.045, td + 0.01]} pos={[0, TORSO_H - 0.01, 0]} color={spec.shirt} />
        <group position={[0, TORSO_H + 0.02, 0]} rotation={[p.hp, p.hy, p.hr]}>
          <Box size={[0.1, 0.05, 0.1]} pos={[0, -0.005, 0]} color={spec.skin} map={skinMap} />
          <group position={[0, HEAD / 2 + 0.025, 0]}>
            <Box size={[HEAD, HEAD, HEAD]} color={spec.skin} map={skinMap} />
            <Face p={p} skinDark={spec.skinDark} />
            <Hair color={spec.hair} messy={spec.messyHair} seed={spec.seed} />
            {[-1, 1].map((s) => (
              <Box key={s} size={[0.02, 0.06, 0.04]} pos={[s * (HEAD / 2 + 0.005), -0.01, 0]} color={spec.skin} map={skinMap} />
            ))}
          </group>
        </group>
        {renderArm(1, p.lsx, p.lsz, p.lel, handL)}
        {renderArm(-1, p.rsx, p.rsz, p.rel, handR)}
      </group>
      {renderLeg(1, p.lhx, p.lhz, p.lkn)}
      {renderLeg(-1, p.rhx, p.rhz, p.rkn)}
    </group>
  );
};
