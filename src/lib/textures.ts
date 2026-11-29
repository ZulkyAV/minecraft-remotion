import * as THREE from 'three';
import {rng} from './anim';

type Draw = (ctx: CanvasRenderingContext2D, size: number, r: () => number) => void;

const cache = new Map<string, THREE.CanvasTexture>();

/** Tekstur pixel-art prosedural (NearestFilter) dengan seed tetap, jadi hasil render selalu sama. */
export function pixelTexture(
  key: string,
  size: number,
  draw: Draw,
  repeat: [number, number] = [1, 1],
): THREE.CanvasTexture {
  const id = `${key}:${repeat.join('x')}`;
  const hit = cache.get(id);
  if (hit) return hit;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d') as CanvasRenderingContext2D;
  ctx.imageSmoothingEnabled = false;
  let seed = 7;
  for (let i = 0; i < key.length; i++) seed = (seed * 31 + key.charCodeAt(i)) >>> 0;
  draw(ctx, size, rng(seed));
  const tex = new THREE.CanvasTexture(canvas);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat[0], repeat[1]);
  cache.set(id, tex);
  return tex;
}

const noisy = (ctx: CanvasRenderingContext2D, size: number, r: () => number, base: string, alt: string[], p = 0.35) => {
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++)
      if (r() < p) {
        ctx.fillStyle = alt[Math.floor(r() * alt.length)];
        ctx.fillRect(x, y, 1, 1);
      }
};

export const tex = {
  brick: (rx = 4, ry = 2) =>
    pixelTexture(
      'brick',
      32,
      (c, s, r) => {
        c.fillStyle = '#b9aea0'; // mortar kusam
        c.fillRect(0, 0, s, s);
        const rows = 8;
        const h = s / rows;
        for (let j = 0; j < rows; j++) {
          const off = j % 2 ? s / 4 : 0;
          for (let i = -1; i < 3; i++) {
            const w = s / 2;
            const shade = ['#a8503a', '#9a4632', '#b35c43', '#8c5a44', '#a65a48'][Math.floor(r() * 5)];
            c.fillStyle = shade;
            c.fillRect(i * w + off + 1, j * h + 1, w - 2, h - 2);
            for (let k = 0; k < 6; k++) {
              c.fillStyle = r() > 0.5 ? '#c27b5e' : '#7d3b2a';
              c.fillRect(i * w + off + 1 + Math.floor(r() * (w - 3)), j * h + 1 + Math.floor(r() * (h - 3)), 1, 1);
            }
          }
        }
      },
      [rx, ry],
    ),
  dirt: (rx = 6, ry = 4) =>
    pixelTexture('dirt', 16, (c, s, r) => noisy(c, s, r, '#8a6a4a', ['#7a5a3c', '#9b7a58', '#6e5037', '#a58463']), [rx, ry]),
  tile: (rx = 8, ry = 8) =>
    pixelTexture(
      'tile',
      16,
      (c, s, r) => {
        noisy(c, s, r, '#e4e6e5', ['#dcdedd', '#eceeed', '#d4d6d6'], 0.2);
        c.fillStyle = '#b8bcbb';
        c.fillRect(0, 0, s, 1);
        c.fillRect(0, 0, 1, s);
      },
      [rx, ry],
    ),
  wood: (rx = 1, ry = 3) =>
    pixelTexture(
      'wood',
      16,
      (c, s, r) => {
        for (let x = 0; x < s; x++) {
          c.fillStyle = ['#c5742a', '#b9671f', '#d0823b', '#a85a1a'][Math.floor(r() * 4)];
          c.fillRect(x, 0, 1, s);
        }
        for (let i = 0; i < 24; i++) {
          c.fillStyle = r() > 0.5 ? '#e29a52' : '#8c4a14';
          c.fillRect(Math.floor(r() * s), Math.floor(r() * s), 1, 2);
        }
      },
      [rx, ry],
    ),
  cream: (rx = 3, ry = 2) =>
    pixelTexture('cream', 16, (c, s, r) => noisy(c, s, r, '#d9d3c3', ['#cdc6b3', '#e4dfd1', '#bdb5a2', '#a9a08a'], 0.45), [rx, ry]),
  concrete: (rx = 3, ry = 1) =>
    pixelTexture('concrete', 16, (c, s, r) => noisy(c, s, r, '#b5b8b5', ['#a6a9a6', '#c4c7c3', '#989c98'], 0.4), [rx, ry]),
  tin: (rx = 6, ry = 1) =>
    pixelTexture(
      'tin',
      16,
      (c, s, r) => {
        for (let x = 0; x < s; x++) {
          c.fillStyle = x % 4 < 2 ? '#8e9594' : '#707776';
          c.fillRect(x, 0, 1, s);
        }
        for (let i = 0; i < 20; i++) {
          c.fillStyle = r() > 0.5 ? '#9ca3a1' : '#5e6463';
          c.fillRect(Math.floor(r() * s), Math.floor(r() * s), 1, 1);
        }
      },
      [rx, ry],
    ),
  mattress: (rx = 1, ry = 3) =>
    pixelTexture(
      'mattress',
      16,
      (c, s, r) => {
        c.fillStyle = '#6f8f9a';
        c.fillRect(0, 0, s, s);
        const cols = ['#2f6f7a', '#b3568a', '#d9c36a', '#e8e1cf', '#4a4f8f'];
        for (let y = 0; y < s; y += 4)
          for (let x = 0; x < s; x += 4) {
            c.fillStyle = cols[Math.floor(r() * cols.length)];
            c.fillRect(x + 1, y + 1, 2, 2);
            c.fillStyle = '#e8e1cf';
            c.fillRect(x, y, 1, 1);
          }
      },
      [rx, ry],
    ),
  blueCloth: () => pixelTexture('bluecloth', 8, (c, s, r) => noisy(c, s, r, '#5b6fb0', ['#4d5f9f', '#6a7fc2', '#3f4f8a'], 0.4)),
  leaf: () => pixelTexture('leaf', 8, (c, s, r) => noisy(c, s, r, '#4f9a3a', ['#3e8230', '#66b34a', '#2f6d27'], 0.5)),
  board: (rx = 1, ry = 1) => pixelTexture('board', 16, (c, s, r) => noisy(c, s, r, '#8d9190', ['#7d8180', '#9da1a0', '#6f7372'], 0.35), [rx, ry]),
  /** Pantulan layar laptop: langit pucat + dedaunan hijau, ala foto asli. */
  screenReflection: () =>
    pixelTexture('screen', 16, (c, s, r) => {
      const g = c.createLinearGradient(0, 0, 0, s);
      g.addColorStop(0, '#2a3238');
      g.addColorStop(0.5, '#3b4a48');
      g.addColorStop(1, '#1b2022');
      c.fillStyle = g;
      c.fillRect(0, 0, s, s);
      for (let i = 0; i < 40; i++) {
        c.fillStyle = r() > 0.5 ? '#5f8a52' : '#7f9a8a';
        c.fillRect(Math.floor(r() * s), Math.floor(r() * s * 0.8), 1 + Math.floor(r() * 2), 1);
      }
    }),
  shirtPrint: () =>
    pixelTexture('shirtprint', 16, (c, s, r) => {
      c.fillStyle = '#1d1d20';
      c.fillRect(0, 0, s, s);
      c.fillStyle = '#6d6f78';
      c.fillRect(3, 5, 10, 1);
      c.fillRect(4, 7, 7, 1);
      c.fillRect(5, 9, 5, 1);
      for (let i = 0; i < 12; i++) {
        c.fillStyle = '#2a2a2e';
        c.fillRect(Math.floor(r() * s), Math.floor(r() * s), 1, 1);
      }
    }),
  skin: (tone: string, dark: string) => pixelTexture(`skin${tone}`, 8, (c, s, r) => noisy(c, s, r, tone, [dark], 0.12)),
};
