import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere, Stars, TorusKnot } from "@react-three/drei";
import { Suspense, useRef } from "react";
import type { Mesh } from "three";

function FloatingKnot() {
  const ref = useRef<Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = state.clock.elapsedTime * 0.2;
    ref.current.rotation.y = state.clock.elapsedTime * 0.3;
  });
  return (
    <Float speed={1.5} rotationIntensity={1} floatIntensity={2}>
      <TorusKnot ref={ref} args={[1, 0.3, 200, 32]} scale={1.1}>
        <MeshDistortMaterial
          color="#22d3ee"
          emissive="#0891b2"
          emissiveIntensity={0.4}
          distort={0.4}
          speed={2}
          roughness={0.1}
          metalness={0.9}
        />
      </TorusKnot>
    </Float>
  );
}

function GlowSphere() {
  return (
    <Float speed={2} floatIntensity={3}>
      <Sphere args={[0.5, 64, 64]} position={[2.5, 1.2, -1]}>
        <MeshDistortMaterial
          color="#e879f9"
          emissive="#a21caf"
          emissiveIntensity={0.6}
          distort={0.6}
          speed={3}
          roughness={0.2}
        />
      </Sphere>
    </Float>
  );
}

function SmallSphere() {
  return (
    <Float speed={1.2} floatIntensity={2}>
      <Sphere args={[0.3, 32, 32]} position={[-2.8, -1, 0]}>
        <MeshDistortMaterial
          color="#fbbf24"
          emissive="#d97706"
          emissiveIntensity={0.5}
          distort={0.5}
          speed={4}
          roughness={0.3}
        />
      </Sphere>
    </Float>
  );
}

export default function Scene3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 50 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#22d3ee" />
        <pointLight position={[-10, -10, -5]} intensity={1} color="#e879f9" />
        <Stars radius={50} depth={50} count={2500} factor={4} fade speed={1} />
        <FloatingKnot />
        <GlowSphere />
        <SmallSphere />
      </Suspense>
    </Canvas>
  );
}
