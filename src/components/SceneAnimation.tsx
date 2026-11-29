import React from 'react';
import {Environment} from './Environment';
import {WorkTable} from './WorkTable';
import {Laptop} from './Laptop';
import {ElectronicComponents} from './ElectronicComponents';
import {DrinksAndProps} from './DrinksAndProps';
import {CharacterA} from './CharacterA';
import {CharacterB} from './CharacterB';

const T = 0.75;

/**
 * Perakit dunia: semua objek ditaruh di koordinat tetap, animasi hidup
 * (karakter, dedaunan) dihitung dari frame lewat SceneContext.
 */
export const SceneAnimation: React.FC = () => (
  <group>
    <Environment />
    <WorkTable />
    {/* laptop gaming A: layar menghadap ke utara-timur (ke A), segitiga kuning di palm rest */}
    <Laptop pos={[0.05, T, -1.35]} rotY={2.56} tilt={0.34} scale={1.05} warningSticker stickers={['#c0392b', '#2980b9']} />
    {/* laptop tertutup di tengah */}
    <Laptop pos={[-0.05, T, -0.55]} rotY={0.1} open={false} bodyColor="#222428" />
    {/* laptop kecil B di ujung selatan meja */}
    <Laptop pos={[-0.05, T, 1.1]} rotY={Math.PI + 0.15} tilt={0.3} scale={0.9} bodyColor="#3a3d44" />
    <ElectronicComponents />
    <DrinksAndProps />
    <CharacterA />
    <CharacterB />
  </group>
);
