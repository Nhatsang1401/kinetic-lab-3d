import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Camera,
  Check,
  Eye,
  EyeOff,
  Moon,
  Pause,
  Play,
  RotateCcw,
  Share2,
  Sun,
  X,
  Zap,
} from 'lucide-react';
import { useAtelierStore, type LightingPreset } from '../../store/useAtelierStore';
import { HOTSPOTS, LIGHTING_THEMES, VIEW_MODES } from '../../data/showcaseData';

export function OverlayUI() {
  const [copied, setCopied] = useState(false);

  const viewMode = useAtelierStore((s) => s.viewMode);
  const lighting = useAtelierStore((s) => s.lighting);
  const activeHotspot = useAtelierStore((s) => s.activeHotspot);
  const showHotspots = useAtelierStore((s) => s.showHotspots);
  const autoRotate = useAtelierStore((s) => s.autoRotate);

  const setViewMode = useAtelierStore((s) => s.setViewMode);
  const setLighting = useAtelierStore((s) => s.setLighting);
  const setActiveHotspot = useAtelierStore((s) => s.setActiveHotspot);
  const toggleHotspots = useAtelierStore((s) => s.toggleHotspots);
  const toggleAutoRotate = useAtelierStore((s) => s.toggleAutoRotate);
  const resetView = useAtelierStore((s) => s.resetView);

  const isDark = LIGHTING_THEMES[lighting].isDark;
  const currentSpot = HOTSPOTS.find((h) => h.id === activeHotspot);

  const handleSnapshot = () => {
    const canvas = document.querySelector('canvas');
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `kinetic-lab-${viewMode}-${lighting}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const handleShare = async () => {
    const params = new URLSearchParams();
    params.set('mode', viewMode);
    params.set('light', lighting);
    if (activeHotspot) params.set('spot', activeHotspot);

    const url = `${window.location.origin}${window.location.pathname}?${params.toString()}`;
    window.history.replaceState({}, '', url);
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const glassClass = isDark
    ? 'border-white/15 bg-zinc-950/65 text-white'
    : 'border-black/10 bg-white/75 text-zinc-900';

  const lightingIcons: Record<LightingPreset, React.ReactNode> = {
    studio: <Sun className="h-3.5 w-3.5" />,
    runway: <Moon className="h-3.5 w-3.5" />,
    cyber: <Zap className="h-3.5 w-3.5" />,
  };

  return (
    <div className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-between p-4 sm:p-8">
      {/* Top Bar */}
      <header className="flex items-start justify-between gap-4">
        <div className={isDark ? 'text-white' : 'text-zinc-900'}>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className="text-[11px] font-medium tracking-[0.3em] uppercase opacity-70">
              Interactive 3D Archive
            </span>
          </div>
          <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
            KINETIC LAB<span className="font-light opacity-50"> // 01</span>
          </h1>
          <p className="mt-0.5 text-xs opacity-60">
            FILA Photogrammetry Edition · Drag to orbit · Click pins to inspect
          </p>
        </div>

        {/* Action Buttons */}
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            onClick={toggleAutoRotate}
            title={autoRotate ? 'Pause Rotation' : 'Auto Rotate'}
            className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition hover:scale-105 ${glassClass}`}
          >
            {autoRotate ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </button>

          <button
            onClick={toggleHotspots}
            title={showHotspots ? 'Hide Hotspots' : 'Show Hotspots'}
            className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition hover:scale-105 ${glassClass}`}
          >
            {showHotspots ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
          </button>

          <button
            onClick={resetView}
            title="Reset Camera"
            className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition hover:scale-105 ${glassClass}`}
          >
            <RotateCcw className="h-4 w-4" />
          </button>

          <button
            onClick={handleSnapshot}
            title="Export PNG Snapshot"
            className={`flex h-9 cursor-pointer items-center gap-2 rounded-full border px-3.5 text-xs font-medium backdrop-blur-md transition hover:scale-105 ${glassClass}`}
          >
            <Camera className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Snapshot</span>
          </button>

          <button
            onClick={handleShare}
            title="Copy Shareable Link"
            className={`flex h-9 cursor-pointer items-center gap-2 rounded-full border px-3.5 text-xs font-medium backdrop-blur-md transition hover:scale-105 ${glassClass}`}
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Share2 className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline">{copied ? 'Copied' : 'Share'}</span>
          </button>
        </div>
      </header>

      {/* Hotspot Detail Card (Right Side) */}
      <AnimatePresence>
        {currentSpot && (
          <motion.aside
            key={currentSpot.id}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 30 }}
            transition={{ duration: 0.3 }}
            className={`pointer-events-auto ml-auto my-auto w-full max-w-xs rounded-2xl border p-5 shadow-2xl backdrop-blur-xl ${glassClass}`}
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-semibold tracking-[0.25em] uppercase opacity-60">
                  {currentSpot.index} — {currentSpot.subtitle}
                </span>
                <h2 className="mt-1 text-lg font-semibold leading-tight">
                  {currentSpot.title}
                </h2>
              </div>
              <button
                onClick={() => setActiveHotspot(null)}
                className="cursor-pointer rounded-full p-1 opacity-60 transition hover:opacity-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-3 text-xs leading-relaxed opacity-80">
              {currentSpot.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {currentSpot.specs.map((spec) => (
                <span
                  key={spec}
                  className={`rounded-full px-2.5 py-1 text-[10px] font-medium ${
                    isDark ? 'bg-white/10 text-zinc-200' : 'bg-black/5 text-zinc-700'
                  }`}
                >
                  {spec}
                </span>
              ))}
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Bottom Controls Dock */}
      <footer className="flex flex-col items-center justify-between gap-3 sm:flex-row sm:items-end">
        {/* Material / Shader Switcher */}
        <div
          className={`pointer-events-auto flex flex-wrap items-center gap-1 rounded-2xl border p-1.5 backdrop-blur-xl ${glassClass}`}
        >
          {VIEW_MODES.map((m) => {
            const active = viewMode === m.id;
            return (
              <button
                key={m.id}
                onClick={() => setViewMode(m.id)}
                className={`cursor-pointer rounded-xl px-3 py-1.5 text-xs font-medium transition ${
                  active
                    ? isDark
                      ? 'bg-white text-black'
                      : 'bg-zinc-900 text-white'
                    : 'opacity-70 hover:opacity-100'
                }`}
              >
                {m.label}
              </button>
            );
          })}
        </div>

        {/* Lighting Preset Switcher */}
        <div className="pointer-events-auto flex flex-col items-center gap-2 sm:items-end">
          <div
            className={`flex items-center gap-1 rounded-2xl border p-1.5 backdrop-blur-xl ${glassClass}`}
          >
            {(Object.keys(LIGHTING_THEMES) as LightingPreset[]).map((key) => {
              const active = lighting === key;
              return (
                <button
                  key={key}
                  onClick={() => setLighting(key)}
                  className={`flex cursor-pointer items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium transition ${
                    active
                      ? isDark
                        ? 'bg-white text-black'
                        : 'bg-zinc-900 text-white'
                      : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  {lightingIcons[key]}
                  <span>{LIGHTING_THEMES[key].label}</span>
                </button>
              );
            })}
          </div>

          <p className={`text-[10px] opacity-45 ${isDark ? 'text-white' : 'text-zinc-900'}`}>
            3D Scan by MAMA&apos;s Sneaker Stop (CC-BY-4.0) · Optimized 51.7MB → 1.88MB
          </p>
        </div>
      </footer>
    </div>
  );
}