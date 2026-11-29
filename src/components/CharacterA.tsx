import React from 'react';
import {Box} from '../lib/voxel';
import {MinecraftHuman, HumanSpec} from './MinecraftHuman';
import {poseA} from '../lib/poses';
import {useSceneTime} from './SceneContext';

/** Karakter A: rambut hitam berantakan, kaos putih, celana panjang gelap, gelang di tangan kiri. */
export const A_SPEC: HumanSpec = {
  skin: '#c58b5f', skinDark: '#a56d46', shirt: '#f1f1ee', pants: '#262831', hair: '#141211', shoe: '#222',
  shorts: false, messyHair: true, shirtPrint: false, braceletLeft: true,
  torsoW: 0.4, torsoD: 0.22, armW: 0.12, legW: 0.17, seed: 21,
};

export const A_POSITION: [number, number, number] = [0.85, 0.14, -1.3];

const Controller: React.FC<{bridge?: boolean}> = ({bridge}) => (
  <group position={[0, 0.0, 0.03]}>
    <Box size={[0.07, 0.04, 0.06]} color="#101012" rough={0.4} />
    {bridge && <Box size={[0.11, 0.025, 0.05]} pos={[-0.09, 0, 0.0]} color="#17181b" />}
    {bridge && <Box size={[0.012, 0.012, 0.012]} pos={[-0.06, 0.022, 0.0]} color="#e53935" shadow={false} />}
  </group>
);

export const CharacterA: React.FC = () => {
  const {t} = useSceneTime();
  const hasController = t > 4.9;
  return (
    <MinecraftHuman
      spec={A_SPEC}
      pose={poseA(t)}
      position={A_POSITION}
      baseYaw={-1.72}
      hipHeight={0.1}
      handL={hasController ? <Controller bridge /> : undefined}
      handR={hasController ? <Controller /> : undefined}
    />
  );
};
