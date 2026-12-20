import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Float, Html, useGLTF } from '@react-three/drei';
import { useAtelierStore } from '../../store/useAtelierStore';
import { HOTSPOTS } from '../../data/showcaseData';

type GLTFResult = {
  nodes: {
    low_po_Default_0: THREE.Mesh;
  };
  materials: {
    Default: THREE.MeshStandardMaterial;
  };
};

export function SneakerModel() {
  const { nodes, materials } = useGLTF(
    '/models/sneaker-transformed.glb'
  ) as unknown as GLTFResult;

  const contentRef = useRef<THREE.Group>(null);

  const viewMode = useAtelierStore((s) => s.viewMode);
  const showHotspots = useAtelierStore((s) => s.showHotspots);
  const activeHotspot = useAtelierStore((s) => s.activeHotspot);
  const setActiveHotspot = useAtelierStore((s) => s.setActiveHotspot);

  useLayoutEffect(() => {
    const group = contentRef.current;
    if (!group) return;

    group.position.set(0, 0, 0);
    group.scale.setScalar(1);
    group.updateMatrixWorld(true);

    const box = new THREE.Box3().setFromObject(group);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const maxDim = Math.max(size.x, size.y, size.z);
    if (maxDim > 0) {
      const targetScale = 2.95 / maxDim;
      group.scale.setScalar(targetScale);
      group.position.set(
        -center.x * targetScale,
        -center.y * targetScale,
        -center.z * targetScale
      );
    }
  }, [nodes]);

  const customMaterials = useMemo(() => {
    const clay = new THREE.MeshStandardMaterial({
      color: '#d6d3d1',
      roughness: 0.92,
      metalness: 0.04,
    });
    const wireframe = new THREE.MeshStandardMaterial({
      color: '#38bdf8',
      emissive: '#0284c7',
      emissiveIntensity: 0.7,
      wireframe: true,
    });
    const holo = new THREE.MeshPhysicalMaterial({
      color: '#c084fc',
      emissive: '#6366f1',
      emissiveIntensity: 0.65,
      roughness: 0.15,
      metalness: 0.85,
      transparent: true,
      opacity: 0.82,
    });
    return { clay, wireframe, holo };
  }, []);

  useEffect(() => {
    return () => {
      customMaterials.clay.dispose();
      customMaterials.wireframe.dispose();
      customMaterials.holo.dispose();
    };
  }, [customMaterials]);

  const activeMaterial =
    viewMode === 'real'
      ? materials.Default
      : viewMode === 'clay'
        ? customMaterials.clay
        : viewMode === 'wireframe'
          ? customMaterials.wireframe
          : customMaterials.holo;

  return (
    <Float
      speed={1.5}
      rotationIntensity={activeHotspot ? 0.03 : 0.18}
      floatIntensity={activeHotspot ? 0.04 : 0.28}
    >
      <group>
        <group ref={contentRef}>
          <mesh
            castShadow
            receiveShadow
            geometry={nodes.low_po_Default_0.geometry}
            material={activeMaterial}
            position={[175.566, 18.604, -7.392]}
            rotation={[-1.82, 0.135, 1.207]}
            scale={100}
          />
        </group>

        {showHotspots &&
          HOTSPOTS.map((spot) => {
            const isActive = activeHotspot === spot.id;
            return (
              <Html key={spot.id} position={spot.position} center zIndexRange={[10, 0]}>
                <div className="group relative flex items-center">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveHotspot(isActive ? null : spot.id);
                    }}
                    aria-label={spot.title}
                    className={`relative flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border text-[9px] font-bold tracking-wider transition-all duration-300 ${
                      isActive
                        ? 'scale-125 border-white bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.9)]'
                        : 'border-white/80 bg-zinc-900/80 text-white backdrop-blur-md hover:scale-110 hover:bg-white hover:text-black'
                    }`}
                  >
                    {!isActive && (
                      <span className="absolute inset-0 animate-ping rounded-full bg-white/30" />
                    )}
                    <span className="relative z-10">{spot.index}</span>
                  </button>

                  {/* Tooltip nhỏ hiện tên bộ phận khi rê chuột vào */}
                  <span className="pointer-events-none ml-2 whitespace-nowrap rounded-full bg-zinc-900/90 px-2.5 py-0.5 text-[10px] font-medium text-white opacity-0 shadow-lg backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100">
                    {spot.shortLabel}
                  </span>
                </div>
              </Html>
            );
          })}
      </group>
    </Float>
  );
}

useGLTF.preload('/models/sneaker-transformed.glb');