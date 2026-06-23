import { Canvas, useFrame } from "@react-three/fiber";
import { Icosahedron, MeshWobbleMaterial } from "@react-three/drei";
import { Suspense, useRef } from "react";
import type { Mesh } from "three";

function Orb({ color }: { color: string }) {
  const ref = useRef<Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = state.clock.elapsedTime * 0.5;
    ref.current.rotation.y = state.clock.elapsedTime * 0.4;
  });
  return (
    <Icosahedron ref={ref} args={[1, 1]} scale={1.3}>
      <MeshWobbleMaterial
        color={color}
        factor={0.4}
        speed={2}
        roughness={0.2}
        metalness={0.8}
        emissive={color}
        emissiveIntensity={0.3}
      />
    </Icosahedron>
  );
}

export default function SkillOrb({ color = "#22d3ee" }: { color?: string }) {
  return (
    <Canvas camera={{ position: [0, 0, 3.2], fov: 45 }} dpr={[1, 2]}>
      <Suspense fallback={null}>
        <ambientLight intensity={0.5} />
        <pointLight position={[5, 5, 5]} intensity={1.5} color={color} />
        <pointLight position={[-5, -5, -5]} intensity={0.8} color="#ffffff" />
        <Orb color={color} />
      </Suspense>
    </Canvas>
  );
}
