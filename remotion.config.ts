import {Config} from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);
// Three.js membutuhkan WebGL. "angle" stabil untuk render headless.
Config.setChromiumOpenGlRenderer('angle');
