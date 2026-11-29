# Minecraft 2.5D Reconstruction (Remotion)

Rekonstruksi video referensi (17,5 dtk, 720x1280) menjadi animasi Minecraft 2.5D, output 1080x1920, 30 FPS, 525 frame.
Dibangun dengan Remotion + React + TypeScript + Three.js (`@remotion/three`). Semua animasi deterministic (fungsi dari nomor frame).

## Instalasi
```bash
npm install
```

## Preview & render
```bash
npm run dev        # Remotion Studio, composition "MinecraftReconstruction"
npm run still      # satu frame PNG (frame 270) ke out/frame.png
npm run render     # MP4 ke out/minecraft-reconstruction.mp4
npm run typecheck  # cek TypeScript
```
Three.js butuh WebGL. Jika render gagal/lambat di mesin tanpa GPU, pakai `--gl=swangle` atau `--gl=angle`.

## Struktur
- `src/config.ts` : ukuran, durasi, toggle (audio asli, caption, rokok) dan **semua keyframe kamera**.
- `src/lib/poses.ts` : keyframe pose/ekspresi Karakter A dan B.
- `src/components/` : Environment, CharacterA, CharacterB, MinecraftHuman, WorkTable, Laptop, ElectronicComponents, DrinksAndProps, CameraController, Lighting, SceneAnimation.
- `scripts/frame-check.ts` : simulasi proyeksi kamera ke kepala/laptop tiap 0,5 dtk. `npx tsx scripts/frame-check.ts`
- `scripts/fit-static-shot.ts` : grid search parameter kamera untuk shot statis detik 9-11,5.
- `public/original-audio.m4a` : audio asli video referensi (matikan dengan `USE_ORIGINAL_AUDIO = false`).

## Catatan
- Koordinat dunia: x timur, y atas, z selatan (satuan ~ meter). Meja memanjang sumbu z.
- Tuning visual: ubah angka di `config.ts` (kamera) dan `poses.ts` (pose), lalu cek lewat Studio.
