'use client';
import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import World from './World';
import { BACKGROUND_THEME } from './content';

export default function Scene3D({ mobile, onLost }) {
  return (
    <Canvas
      dpr={[1, mobile ? 1.25 : 1.6]}
      gl={{ antialias: !mobile, powerPreference: 'high-performance', toneMapping: THREE.ACESFilmicToneMapping }}
      camera={{ fov: 46, near: 0.1, far: 900, position: [0, 22, 30] }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener('webglcontextlost', (e) => { e.preventDefault(); onLost(); });
      }}
    >
      <Suspense fallback={null}>
        <World mobile={mobile} theme={BACKGROUND_THEME} />
      </Suspense>
    </Canvas>
  );
}
