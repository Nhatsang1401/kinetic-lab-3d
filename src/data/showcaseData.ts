import type { HotspotId, LightingPreset, ViewMode } from '../store/useAtelierStore';

export interface HotspotData {
  id: HotspotId;
  index: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  description: string;
  specs: string[];
  position: [number, number, number];
  cameraPos: [number, number, number];
  cameraTarget: [number, number, number];
}

export const HOTSPOTS: HotspotData[] = [
  {
    id: 'sole',
    index: '01',
    shortLabel: 'Outsole',
    title: 'Sculpted Chunky Outsole',
    subtitle: 'ARCHITECTURE & TRACTION',
    description:
      'High-volume dual-density midsole engineered for architectural silhouette balance and responsive urban impact absorption.',
    specs: ['Dual-Density EVA', '42mm Stack Height', 'Sawtooth Grip'],
    position: [0.35, -0.46, 0.52],
    cameraPos: [0.85, -0.15, 2.55],
    cameraTarget: [0.25, -0.35, 0.15],
  },
  {
    id: 'upper',
    index: '02',
    shortLabel: 'Upper Panel',
    title: 'Layered Panel Upper',
    subtitle: 'SURFACE PHOTOMETRY',
    description:
      'Captured via high-resolution 3D photogrammetry to preserve natural leather creasing, micro-stitching, and layered paneling.',
    specs: ['Full-Grain Synthetic', 'Multi-Panel Overlay', 'Draco 96% Compressed'],
    position: [0.68, -0.04, 0.44],
    cameraPos: [2.05, 0.45, 2.25],
    cameraTarget: [0.45, -0.05, 0.1],
  },
  {
    id: 'collar',
    index: '03',
    shortLabel: 'Tongue & Crest',
    title: 'Embossed Tongue & Collar',
    subtitle: 'ERGONOMIC LOCKDOWN',
    description:
      'Signature sculpted tongue with embossed heritage crest and plush padded ankle collar built for all-day sculptural comfort.',
    specs: ['Embossed Heritage Logo', 'Memory Foam Core', 'Pull-Tab Loop'],
    position: [-0.22, 0.62, 0.08],
    cameraPos: [1.35, 1.25, 2.05],
    cameraTarget: [-0.15, 0.38, 0.0],
  },
  {
    id: 'heel',
    index: '04',
    shortLabel: 'Heel Counter',
    title: 'Reinforced Heel Counter',
    subtitle: 'ARCHIVE HERITAGE',
    description:
      'External structured heel cage combining 90s heritage streetwear DNA with modern geometric tension lines.',
    specs: ['TPU Heel Stabilizer', 'Contoured Rear Cage', 'Archive Edition'],
    position: [-1.18, -0.02, 0.22],
    cameraPos: [-2.45, 0.5, 1.85],
    cameraTarget: [-0.75, -0.05, 0.0],
  },
];

export const VIEW_MODES: { id: ViewMode; label: string; tag: string }[] = [
  { id: 'real', label: 'Real Scan', tag: 'PBR' },
  { id: 'clay', label: 'Studio Clay', tag: 'MATTE' },
  { id: 'wireframe', label: 'Topology', tag: 'MESH' },
  { id: 'holo', label: 'Cyber Holo', tag: 'FX' },
];

export const LIGHTING_THEMES: Record<
  LightingPreset,
  {
    label: string;
    bg: string;
    isDark: boolean;
    envPreset: 'studio' | 'city' | 'night';
  }
> = {
  studio: {
    label: 'Editorial',
    bg: '#e5e3dc',
    isDark: false,
    envPreset: 'studio',
  },
  runway: {
    label: 'Runway',
    bg: '#09090b',
    isDark: true,
    envPreset: 'city',
  },
  cyber: {
    label: 'Cyber',
    bg: '#050510',
    isDark: true,
    envPreset: 'night',
  },
};