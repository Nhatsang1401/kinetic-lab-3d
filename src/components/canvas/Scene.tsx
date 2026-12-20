import { Suspense, useEffect, useRef, type ComponentRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, OrbitControls } from '@react-three/drei';
import { SneakerModel } from './SneakerModel';
import { useAtelierStore } from '../../store/useAtelierStore';
import { HOTSPOTS, LIGHTING_THEMES } from '../../data/showcaseData';

// Góc nghiêng 3/4 ngang thân giày chuẩn Sneaker Showcase
const DEFAULT_CAMERA_POS = new THREE.Vector3(1.15, 0.45, 3.2);
const DEFAULT_TARGET = new THREE.Vector3(0, -0.05, 0);

function CameraRig() {
  const controlsRef = useRef<ComponentRef<typeof OrbitControls>>(null);
  const { camera } = useThree();

  const activeHotspot = useAtelierStore((s) => s.activeHotspot);
  const autoRotate = useAtelierStore((s) => s.autoRotate);

  const isTransitioning = useRef(false);
  const targetPos = useRef(DEFAULT_CAMERA_POS.clone());
  const targetLookAt = useRef(DEFAULT_TARGET.clone());

  useEffect(() => {
    const spot = HOTSPOTS.find((h) => h.id === activeHotspot);
    if (spot) {
      targetPos.current.set(...spot.cameraPos);
      targetLookAt.current.set(...spot.cameraTarget);
    } else {
      targetPos.current.copy(DEFAULT_CAMERA_POS);
      targetLookAt.current.copy(DEFAULT_TARGET);
    }
    isTransitioning.current = true;
  }, [activeHotspot]);

  useFrame((_, delta) => {
    if (!isTransitioning.current || !controlsRef.current) return;

    const step = 1 - Math.exp(-4.5 * delta);
    camera.position.lerp(targetPos.current, step);
    controlsRef.current.target.lerp(targetLookAt.current, step);
    controlsRef.current.update();

    if (
      camera.position.distanceTo(targetPos.current) < 0.02 &&
      controlsRef.current.target.distanceTo(targetLookAt.current) < 0.02
    ) {
      isTransitioning.current = false;
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enablePan={false}
      enableDamping
      dampingFactor={0.06}
      autoRotate={autoRotate && !activeHotspot}
      autoRotateSpeed={0.9}
      minDistance={1.9}
      maxDistance={5.2}
      minPolarAngle={0.25}
      maxPolarAngle={Math.PI / 1.8}
      onStart={() => {
        isTransitioning.current = false;
      }}
    />
  );
}

function LightingSetup() {
  const lighting = useAtelierStore((s) => s.lighting);
  const theme = LIGHTING_THEMES[lighting];

  return (
    <>
      <Environment
        preset={theme.envPreset}
        environmentIntensity={lighting === 'studio' ? 0.35 : lighting === 'cyber' ? 0.45 : 0.75}
      />

      {lighting === 'studio' && (
        <>
          <ambientLight intensity={0.35} />
          {/* Đèn chính chiếu xiên tạo khối rõ nét cho giày trắng */}
          <directionalLight position={[4, 6, 3]} intensity={1.0} color="#fffaf0" castShadow />
          <directionalLight position={[-5, 2, -3]} intensity={0.45} color="#dbeafe" />
        </>
      )}

      {lighting === 'runway' && (
        <>
          <ambientLight intensity={0.2} />
          <spotLight
            position={[0.5, 6, 2.5]}
            angle={0.45}
            penumbra={0.85}
            intensity={38}
            color="#fff7ed"
            castShadow
          />
          <pointLight position={[-3, 1.2, -3]} intensity={7} color="#93c5fd" />
        </>
      )}

      {lighting === 'cyber' && (
        <>
          <ambientLight intensity={0.18} />
          <pointLight position={[3, 2, 3]} intensity={20} color="#22d3ee" />
          <pointLight position={[-3, 1.5, -2]} intensity={22} color="#e879f9" />
          <spotLight position={[0, 5, 0]} intensity={16} color="#818cf8" />
        </>
      )}

      <ContactShadows
        position={[0, -0.78, 0]}
        opacity={theme.isDark ? 0.75 : 0.45}
        scale={6.5}
        blur={2.2}
        far={2.8}
        color={lighting === 'cyber' ? '#1e1b4b' : '#18181b'}
      />
    </>
  );
}

export function Scene() {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [1.15, 0.45, 3.2], fov: 36 }}
      gl={{ preserveDrawingBuffer: true, antialias: true, toneMappingExposure: 0.92 }}
      className="h-full w-full touch-none"
    >
      <Suspense fallback={null}>
        <LightingSetup />
        <SneakerModel />
      </Suspense>
      <CameraRig />
    </Canvas>
  );
}