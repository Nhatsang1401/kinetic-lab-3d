import { create } from 'zustand';

export type ViewMode = 'real' | 'clay' | 'wireframe' | 'holo';
export type LightingPreset = 'studio' | 'runway' | 'cyber';
export type HotspotId = 'sole' | 'upper' | 'collar' | 'heel';

interface AtelierState {
  viewMode: ViewMode;
  lighting: LightingPreset;
  activeHotspot: HotspotId | null;
  showHotspots: boolean;
  autoRotate: boolean;
  setViewMode: (mode: ViewMode) => void;
  setLighting: (preset: LightingPreset) => void;
  setActiveHotspot: (id: HotspotId | null) => void;
  toggleHotspots: () => void;
  toggleAutoRotate: () => void;
  resetView: () => void;
}

export const useAtelierStore = create<AtelierState>((set) => ({
  viewMode: 'real',
  lighting: 'runway',
  activeHotspot: null,
  showHotspots: true,
  autoRotate: true,
  setViewMode: (viewMode) => set({ viewMode }),
  setLighting: (lighting) => set({ lighting }),
  setActiveHotspot: (activeHotspot) =>
    set({
      activeHotspot,
      autoRotate: activeHotspot ? false : true,
    }),
  toggleHotspots: () => set((s) => ({ showHotspots: !s.showHotspots })),
  toggleAutoRotate: () => set((s) => ({ autoRotate: !s.autoRotate })),
  resetView: () =>
    set({
      activeHotspot: null,
      autoRotate: true,
    }),
}));