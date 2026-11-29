import React from 'react';

/** Siang hari, cahaya hangat dari kiri-atas + langit pucat; bayangan lembut. */
export const Lighting: React.FC = () => (
  <>
    <color attach="background" args={['#bcd9ef']} />
    <fog attach="fog" args={['#cfe3f3', 20, 45]} />
    <hemisphereLight args={['#dcecff', '#c9a985', 1.0]} />
    <ambientLight intensity={0.35} color="#fff4e0" />
    <directionalLight
      position={[-4, 9, 3]}
      intensity={2.6}
      color="#fff0d0"
      castShadow
      shadow-mapSize-width={2048}
      shadow-mapSize-height={2048}
      shadow-camera-left={-7}
      shadow-camera-right={7}
      shadow-camera-top={7}
      shadow-camera-bottom={-7}
      shadow-camera-near={1}
      shadow-camera-far={30}
      shadow-bias={-0.0005}
      shadow-normalBias={0.02}
    />
    {/* pengisi lembut dari sisi berlawanan agar area teduh (B) tidak hitam */}
    <directionalLight position={[5, 4, 6]} intensity={0.5} color="#dfe9ff" />
  </>
);
