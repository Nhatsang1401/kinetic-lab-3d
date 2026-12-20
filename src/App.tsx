import { useEffect } from 'react';
import { Scene } from './components/canvas/Scene';
import { OverlayUI } from './components/ui/OverlayUI';
import { LoaderScreen } from './components/ui/LoaderScreen';
import {
  useAtelierStore,
  type HotspotId,
  type LightingPreset,
  type ViewMode,
} from './store/useAtelierStore';
import { LIGHTING_THEMES } from './data/showcaseData';

export default function App() {
  const lighting = useAtelierStore((s) => s.lighting);
  const setViewMode = useAtelierStore((s) => s.setViewMode);
  const setLighting = useAtelierStore((s) => s.setLighting);
  const setActiveHotspot = useAtelierStore((s) => s.setActiveHotspot);

  // Đọc cấu hình từ Share URL lúc mới vào trang
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const mode = params.get('mode') as ViewMode | null;
    const light = params.get('light') as LightingPreset | null;
    const spot = params.get('spot') as HotspotId | null;

    if (mode && ['real', 'clay', 'wireframe', 'holo'].includes(mode)) {
      setViewMode(mode);
    }
    if (light && ['studio', 'runway', 'cyber'].includes(light)) {
      setLighting(light);
    }
    if (spot && ['sole', 'upper', 'collar', 'heel'].includes(spot)) {
      setActiveHotspot(spot);
    }
  }, [setViewMode, setLighting, setActiveHotspot]);

  const theme = LIGHTING_THEMES[lighting];

  return (
    <main
      style={{ backgroundColor: theme.bg }}
      className="relative h-screen w-screen overflow-hidden transition-colors duration-700 select-none"
    >
      {/* Kinetic Editorial Background Typography */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-0 flex items-center justify-center overflow-hidden ${
          theme.isDark ? 'text-white/[0.04]' : 'text-black/[0.045]'
        }`}
      >
        <span className="whitespace-nowrap text-[20vw] font-black tracking-tighter uppercase">
          KINETIC
        </span>
      </div>

      {/* Interactive 3D Canvas */}
      <div className="relative z-10 h-full w-full">
        <Scene />
      </div>

      {/* Editorial UI & Controls */}
      <OverlayUI />

      {/* Progress Loading Screen */}
      <LoaderScreen />
    </main>
  );
}