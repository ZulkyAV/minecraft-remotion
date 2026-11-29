import React, {createContext, useContext} from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';

type SceneTime = {frame: number; t: number; fps: number};
const Ctx = createContext<SceneTime>({frame: 0, t: 0, fps: 30});

/**
 * Remotion's useCurrentFrame tidak otomatis tersedia di dalam <ThreeCanvas> (React reconciler terpisah),
 * jadi waktu dibaca di luar canvas lalu diteruskan lewat context ini.
 */
export const SceneTimeProvider: React.FC<{frame: number; fps: number; children: React.ReactNode}> = ({frame, fps, children}) => (
  <Ctx.Provider value={{frame, t: frame / fps, fps}}>{children}</Ctx.Provider>
);

export const useSceneTime = () => useContext(Ctx);

/** Dipakai di luar canvas (MainComposition) untuk membaca frame Remotion. */
export const useRemotionTime = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return {frame, fps};
};
