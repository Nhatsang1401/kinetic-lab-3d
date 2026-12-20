# KINETIC LAB // 01 — Interactive 3D Footwear Archive

An interactive, editorial-grade 3D product showcase built with **React, TypeScript, Three.js (React Three Fiber), Zustand, and Tailwind CSS**. Designed to inspect high-resolution 3D photogrammetry footwear scans in real time with dynamic lighting, custom material modes, and interactive spatial hotspots.

🔗 **Live Demo:** _[Paste your Vercel URL here after deploy]_

![KINETIC LAB 3D Preview](./docs/preview.jpg)

## ✨ Key Features

- **Real-Time 3D Inspection:** Smooth 360° orbit controls with bounded polar angles, exponential damping, and auto-rotation toggle.
- **4 Material & Shader Modes:** Instant switching between **Real Scan (PBR)**, **Studio Clay**, **Topology (Wireframe)**, and **Cyber Holo (Physical)**.
- **3 Lighting Stages:** Synchronized 3D lighting + UI theme switching (**Editorial**, **Runway**, **Cyber**).
- **Interactive 3D Hotspots & Camera Rig:** 4 spatial pins that smoothly animate the camera to close-up inspection angles and automatically yield control when the user drags manually.
- **Shareable State via URL:** Serializes active view mode, lighting preset, and selected hotspot into query parameters so custom views can be shared with one click.
- **WebGL Snapshot Export:** Captures high-resolution transparent/styled PNG screenshots directly from the WebGL canvas buffer.

## ⚙️ Engineering & Performance Highlights

- **96% 3D Asset Compression:** Optimized raw photogrammetry `.glb` scan from **51.69 MB → 1.88 MB** using Draco geometry compression and WebP texture resizing via `gltfjsx`.
- **Automatic Bounding-Box Normalization:** Programmatically computes `THREE.Box3` bounds on mount to auto-center off-origin photogrammetry scans and normalize scale consistently across StrictMode renders.
- **Frame-Rate Independent Animation:** Uses exponential smoothing (`1 - Math.exp(-k * delta)`) inside `useFrame` so camera transitions feel identical on 60Hz and 144Hz monitors.
- **GPU Memory Hygiene:** Memoizes custom materials and disposes allocated GPU resources cleanly on unmount; caps device pixel ratio (`dpr={[1, 2]}`) for stable 60 FPS across high-DPI displays.

## 🛠 Tech Stack

- **Core:** React, TypeScript, Vite
- **3D Graphics:** Three.js, `@react-three/fiber`, `@react-three/drei`
- **State & Motion:** Zustand, Framer Motion
- **Styling:** Tailwind CSS v4, Lucide Icons

## 🚀 Local Setup

```bash
git clone https://github.com/<your-username>/kinetic-lab-3d.git
cd kinetic-lab-3d
npm install
npm run dev
```

## 📄 Credits

- 3D Footwear Scan: *FILA Sneaker scan* by [MAMA's Sneaker Stop](https://sketchfab.com/mamasneakers) licensed under [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).