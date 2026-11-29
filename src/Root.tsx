import React from 'react';
import {Composition} from 'remotion';
import {DURATION_IN_FRAMES, FPS, HEIGHT, WIDTH} from './config';
import {MainComposition} from './MainComposition';

export const RemotionRoot: React.FC = () => (
  <Composition
    id="MinecraftReconstruction"
    component={MainComposition}
    durationInFrames={DURATION_IN_FRAMES}
    fps={FPS}
    width={WIDTH}
    height={HEIGHT}
  />
);
