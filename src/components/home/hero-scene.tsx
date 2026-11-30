"use client";

import { Canvas } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import { Planet } from "@/shared/graphics/planet";

export function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0.15, 4.6], fov: 42 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <color attach="background" args={["#07080d"]} />
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 2, 3]} intensity={2.4} color="#e7fbff" />
      <pointLight position={[-3, -1, 2]} intensity={10} color="#7c5cff" />
      <Stars radius={80} depth={40} count={1400} factor={3} fade speed={0.35} />
      <group position={[1.15, -0.85, 0]}>
        <Planet radius={1.15} />
      </group>
    </Canvas>
  );
}
