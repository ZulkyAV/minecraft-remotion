import React from 'react';
import * as THREE from 'three';
import type {V3} from './anim';

export type BoxProps = {
  size: V3;
  pos?: V3;
  rot?: V3;
  color?: string;
  map?: THREE.Texture | null;
  rough?: number;
  metal?: number;
  opacity?: number;
  emissive?: string;
  emissiveIntensity?: number;
  shadow?: boolean;
  children?: React.ReactNode;
};

/** Balok voxel dasar: semua objek di scene dibangun dari sini. */
export const Box: React.FC<BoxProps> = ({
  size,
  pos = [0, 0, 0],
  rot = [0, 0, 0],
  color = '#ffffff',
  map = null,
  rough = 0.9,
  metal = 0,
  opacity = 1,
  emissive,
  emissiveIntensity = 1,
  shadow = true,
  children,
}) => (
  <mesh position={pos} rotation={rot} castShadow={shadow && opacity > 0.9} receiveShadow>
    <boxGeometry args={size} />
    <meshStandardMaterial
      color={color}
      map={map ?? undefined}
      roughness={rough}
      metalness={metal}
      transparent={opacity < 1}
      opacity={opacity}
      emissive={emissive ?? '#000000'}
      emissiveIntensity={emissive ? emissiveIntensity : 0}
    />
    {children}
  </mesh>
);

/** Silinder 8 sisi: terasa "voxel" tapi tetap bulat untuk gelas, kaleng, tiang. */
export const Cyl: React.FC<{
  r: number;
  h: number;
  pos?: V3;
  rot?: V3;
  color?: string;
  opacity?: number;
  segments?: number;
  map?: THREE.Texture | null;
}> = ({r, h, pos = [0, 0, 0], rot = [0, 0, 0], color = '#ffffff', opacity = 1, segments = 8, map = null}) => (
  <mesh position={pos} rotation={rot} castShadow={opacity > 0.9} receiveShadow>
    <cylinderGeometry args={[r, r, h, segments]} />
    <meshStandardMaterial
      color={color}
      map={map ?? undefined}
      roughness={0.8}
      transparent={opacity < 1}
      opacity={opacity}
    />
  </mesh>
);

/** Bayangan kontak palsu (pseudo ambient occlusion) di bawah objek. */
export const Contact: React.FC<{size: [number, number]; pos: V3; opacity?: number}> = ({size, pos, opacity = 0.28}) => (
  <mesh position={pos} rotation={[-Math.PI / 2, 0, 0]}>
    <planeGeometry args={size} />
    <meshBasicMaterial color="#1a120a" transparent opacity={opacity} depthWrite={false} />
  </mesh>
);
