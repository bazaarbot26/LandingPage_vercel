import React, { useRef, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float } from '@react-three/drei';

function GlowOrb({ position, scale, speed }) {
  const ref = useRef();
  useFrame((state) => {
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * speed) * 0.3;
    ref.current.rotation.y = Math.cos(state.clock.elapsedTime * speed) * 0.3;
  });
  return (
    <Float speed={speed} rotationIntensity={0.4} floatIntensity={1.5}>
      <mesh ref={ref} position={position} scale={scale}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial
          color="#1E6B43"
          emissive="#1E6B43"
          emissiveIntensity={0.5}
          transparent
          opacity={0.3}
          roughness={0.2}
        />
      </mesh>
    </Float>
  );
}

function OrbGroup() {
  const groupRef = useRef();
  const { pointer } = useThree();

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += (pointer.x * 0.15 - groupRef.current.rotation.y) * 0.02;
      groupRef.current.rotation.x += (-pointer.y * 0.1 - groupRef.current.rotation.x) * 0.02;
    }
  });

  return (
    <group ref={groupRef}>
      <GlowOrb position={[-2.5, 1.2, -1]} scale={0.6} speed={1.2} />
      <GlowOrb position={[2.8, -0.8, -2]} scale={0.8} speed={0.8} />
      <GlowOrb position={[-1, -1.5, 0]} scale={0.4} speed={1.6} />
      <GlowOrb position={[1.5, 2, -1.5]} scale={0.5} speed={1.0} />
      <GlowOrb position={[0, 0.5, -3]} scale={0.7} speed={0.6} />
      <GlowOrb position={[-3, -0.3, -2.5]} scale={0.3} speed={1.8} />
    </group>
  );
}

function SceneContent() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={0.6} color="#1E6B43" />
      <pointLight position={[-5, -5, 3]} intensity={0.3} color="#2D9B63" />
      <OrbGroup />
    </>
  );
}

export default function FloatingScene() {
  try {
    return (
      <div className="absolute inset-0 -z-10">
        <Canvas
          style={{ position: 'absolute', inset: 0 }}
          camera={{ position: [0, 0, 5], fov: 45 }}
          dpr={[1, 1.5]}
        >
          <Suspense fallback={null}>
            <SceneContent />
          </Suspense>
        </Canvas>
      </div>
    );
  } catch {
    return null;
  }
}
