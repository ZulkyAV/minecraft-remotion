import React from 'react';
import {Box} from '../lib/voxel';
import {MinecraftHuman, HumanSpec} from './MinecraftHuman';
import {poseB} from '../lib/poses';
import {useSceneTime} from './SceneContext';
import {SHOW_CIGARETTE} from '../config';

/** Karakter B: rambut hitam pendek, kaos hitam bergambar, celana pendek hitam, badan lebih bongsor. */
export const B_SPEC: HumanSpec = {
  skin: '#d3a07a', skinDark: '#b4825d', shirt: '#1c1c1f', pants: '#17171a', hair: '#111111', shoe: '#222',
  shorts: true, messyHair: false, shirtPrint: true, braceletLeft: false,
  torsoW: 0.54, torsoD: 0.3, armW: 0.15, legW: 0.21, seed: 33,
};

export const B_POSITION: [number, number, number] = [0.75, 0.14, 2.2];

const Cigarette: React.FC = () => (
  <group position={[0, 0.02, 0.05]}>
    <Box size={[0.012, 0.012, 0.09]} color="#f2efe6" shadow={false} />
    <Box size={[0.0125, 0.0125, 0.025]} pos={[0, 0, -0.03]} color="#c98a3d" shadow={false} />
    <Box size={[0.011, 0.011, 0.006]} pos={[0, 0, 0.045]} color="#ff7a1a" emissive="#ff5a00" emissiveIntensity={0.8} shadow={false} />
  </group>
);

export const CharacterB: React.FC = () => {
  const {t} = useSceneTime();
  const showCig = SHOW_CIGARETTE && t > 12.3;
  return (
    <MinecraftHuman
      spec={B_SPEC}
      pose={poseB(t)}
      position={B_POSITION}
      baseYaw={Math.PI}
      hipHeight={0.11}
      handR={showCig ? <Cigarette /> : undefined}
    />
  );
};
