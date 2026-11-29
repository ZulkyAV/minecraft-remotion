import React from 'react';
import {AbsoluteFill, Audio, staticFile} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {CAPTION_TEXT, HEIGHT, SHOW_ORIGINAL_CAPTION, USE_ORIGINAL_AUDIO, WIDTH} from './config';
import {Lighting} from './components/Lighting';
import {CameraController} from './components/CameraController';
import {SceneAnimation} from './components/SceneAnimation';
import {SceneTimeProvider, useRemotionTime} from './components/SceneContext';

export const MainComposition: React.FC = () => {
  const {frame, fps} = useRemotionTime();
  return (
    <AbsoluteFill style={{backgroundColor: '#bcd9ef'}}>
      <ThreeCanvas
        width={WIDTH}
        height={HEIGHT}
        shadows
        camera={{fov: 66, position: [-0.1, 1.55, 1.5], near: 0.05, far: 60}}
        gl={{antialias: true}}
      >
        <SceneTimeProvider frame={frame} fps={fps}>
          <Lighting />
          <CameraController />
          <SceneAnimation />
        </SceneTimeProvider>
      </ThreeCanvas>
      {SHOW_ORIGINAL_CAPTION && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 150,
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              background: 'rgba(0,0,0,0.88)',
              color: '#fff',
              fontFamily: 'Arial, Helvetica, sans-serif',
              fontWeight: 700,
              fontSize: 25,
              padding: '4px 10px',
              borderRadius: 4,
              whiteSpace: 'nowrap',
            }}
          >
            {CAPTION_TEXT}
          </div>
        </div>
      )}
      {USE_ORIGINAL_AUDIO && <Audio src={staticFile('original-audio.m4a')} />}
    </AbsoluteFill>
  );
};
