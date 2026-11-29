import React from 'react';
import {Box, Contact} from '../lib/voxel';
import {tex} from '../lib/textures';

/** Meja kayu dua tingkat (atas + rak bawah), memanjang di sumbu z. */
export const TABLE = {x: -0.05, z0: -1.8, z1: 1.6, top: 0.75, w: 0.7, shelf: 0.3};

export const WorkTable: React.FC = () => {
  const len = TABLE.z1 - TABLE.z0;
  const cz = (TABLE.z0 + TABLE.z1) / 2;
  const wood = tex.wood(1, 4);
  const woodDark = tex.wood(1, 3);
  return (
    <group>
      {/* papan atas */}
      <Box size={[TABLE.w, 0.05, len]} pos={[TABLE.x, TABLE.top - 0.025, cz]} map={wood} color="#e0b080" />
      {/* tepi depan/belakang menebal */}
      <Box size={[TABLE.w + 0.03, 0.03, 0.05]} pos={[TABLE.x, TABLE.top - 0.065, TABLE.z0 + 0.02]} map={woodDark} color="#c99560" />
      <Box size={[TABLE.w + 0.03, 0.03, 0.05]} pos={[TABLE.x, TABLE.top - 0.065, TABLE.z1 - 0.02]} map={woodDark} color="#c99560" />
      {/* kaki meja */}
      {[TABLE.z0 + 0.08, cz, TABLE.z1 - 0.08].flatMap((z) =>
        [-1, 1].map((s) => (
          <Box key={`${z}-${s}`} size={[0.07, TABLE.top - 0.05, 0.07]} pos={[TABLE.x + s * (TABLE.w / 2 - 0.05), (TABLE.top - 0.05) / 2, z]} map={woodDark} color="#b9803f" />
        )),
      )}
      {/* rak bawah */}
      <Box size={[TABLE.w - 0.06, 0.035, len - 0.12]} pos={[TABLE.x, TABLE.shelf, cz]} map={woodDark} color="#a8703a" />
      {[-1, 1].map((s) => (
        <Box key={s} size={[0.04, 0.06, len - 0.1]} pos={[TABLE.x + s * (TABLE.w / 2 - 0.05), TABLE.shelf + 0.03, cz]} map={woodDark} color="#b9803f" />
      ))}
      <Contact size={[TABLE.w + 0.3, len + 0.3]} pos={[TABLE.x, 0.004, cz]} opacity={0.22} />
    </group>
  );
};
