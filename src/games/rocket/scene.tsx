"use client";

import { Sparkles, Stars, useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { Suspense, useEffect, useRef, useState } from "react";
import type { Group } from "three";
import { assets } from "@/games/rocket/config";
import { probeAsset } from "@/shared/asset-loading";
import { Planet } from "@/shared/graphics/planet";

export function LiftoffScene({
  altitude,
  flying,
  reducedMotion,
}: {
  altitude: number;
  flying: boolean;
  reducedMotion: boolean;
}) {
  return (
    <>
      <color attach="background" args={["#050816"]} />
      <ambientLight intensity={0.35} />
      <directionalLight position={[6, 4, 4]} intensity={2.4} color="#dbeafe" />
      <pointLight position={[-4, 2, 3]} color="#7dd3fc" intensity={12} />
      <Stars
        radius={80}
        depth={50}
        count={reducedMotion ? 600 : 2200}
        factor={3.2}
        fade
        speed={reducedMotion ? 0 : 0.4}
      />
      <CameraRig altitude={altitude} reducedMotion={reducedMotion} />
      <Earth altitude={altitude} />
      <Moon />
      <Craft altitude={altitude} flying={flying} reducedMotion={reducedMotion} />
    </>
  );
}

function CameraRig({ altitude, reducedMotion }: { altitude: number; reducedMotion: boolean }) {
  useFrame(({ camera, clock }) => {
    const t = clock.elapsedTime;
    const sway = reducedMotion ? 0 : Math.sin(t * 0.22) * 0.45;
    camera.position.set(1.15 + sway, 0.7 + altitude * 0.85, 6.6 - altitude * 1.15);
    camera.lookAt(0.15, 0.35 + altitude * 0.7, 0);
  });
  return null;
}

function Earth({ altitude }: { altitude: number }) {
  return (
    <group position={[1.8, -3.6 - altitude * 3.4, -1.4]}>
      <Planet radius={2.7} rings={false} />
      <Clouds />
    </group>
  );
}

function Clouds() {
  const ref = useRef<Group>(null);
  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.y = clock.elapsedTime * 0.04;
  });
  const puffs: Array<[number, number, number, number]> = [
    [1.15, 0.35, 0.4, 0.7],
    [-0.8, 0.7, 0.9, 0.55],
    [0.3, -0.45, 1.15, 0.62],
    [1.3, -0.55, -0.35, 0.5],
    [-1.2, -0.15, -0.7, 0.58],
    [0.1, 1.05, -0.4, 0.42],
  ];
  return (
    <group ref={ref}>
      {puffs.map(([x, y, z, scale], index) => (
        <mesh key={index} position={[x * 2.15, y * 1.5, z * 2.15]} scale={[scale * 1.4, scale * 0.45, scale]}>
          <sphereGeometry args={[0.7, 18, 18]} />
          <meshStandardMaterial color="#f7fbff" transparent opacity={0.62} roughness={1} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
}

function Moon() {
  return (
    <mesh position={[5.4, 2.6, -7.5]}>
      <sphereGeometry args={[0.48, 24, 24]} />
      <meshStandardMaterial color="#d5dbe3" roughness={0.92} />
    </mesh>
  );
}

function Craft({
  altitude,
  flying,
  reducedMotion,
}: {
  altitude: number;
  flying: boolean;
  reducedMotion: boolean;
}) {
  const ref = useRef<Group>(null);
  const [hasModel, setHasModel] = useState(false);

  useEffect(() => {
    let active = true;
    void probeAsset(assets.model).then((found) => {
      if (active) setHasModel(found);
    });
    return () => {
      active = false;
    };
  }, []);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const bob = reducedMotion ? 0 : Math.sin(clock.elapsedTime * (flying ? 2.4 : 1.2)) * 0.04;
    ref.current.position.y = -0.15 + altitude * 1.35 + bob;
    ref.current.rotation.z = -0.42 + (reducedMotion ? 0 : Math.sin(clock.elapsedTime * 0.6) * 0.04);
  });

  return (
    <group ref={ref} position={[0.15, 0, 0]} rotation={[0.25, 0.55, -0.42]}>
      <Suspense fallback={<RocketBody />}>{hasModel ? <ImportedCraft /> : <RocketBody />}</Suspense>
      <Flames active={flying} reducedMotion={reducedMotion} />
    </group>
  );
}

function ImportedCraft() {
  const gltf = useGLTF(assets.model);
  return <primitive object={gltf.scene} />;
}

function RocketBody() {
  return (
    <group>
      <mesh position={[0, 1.05, 0]}>
        <coneGeometry args={[0.26, 0.52, 28]} />
        <meshStandardMaterial color="#f5f7fb" metalness={0.45} roughness={0.22} />
      </mesh>
      <mesh position={[0, 0.28, 0]}>
        <cylinderGeometry args={[0.26, 0.3, 1.05, 28]} />
        <meshStandardMaterial color="#e7edf5" metalness={0.5} roughness={0.28} />
      </mesh>
      <mesh position={[0, 0.48, 0]}>
        <cylinderGeometry args={[0.268, 0.272, 0.12, 28]} />
        <meshStandardMaterial color="#ff5a1f" metalness={0.2} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.72, 0.2]}>
        <sphereGeometry args={[0.08, 20, 20]} />
        <meshStandardMaterial color="#bff3ff" emissive="#38bdf8" emissiveIntensity={1.6} roughness={0.15} />
      </mesh>
      {[0, 120, 240].map((degrees) => {
        const radians = (degrees * Math.PI) / 180;
        return (
          <mesh
            key={degrees}
            position={[Math.sin(radians) * 0.28, -0.18, Math.cos(radians) * 0.28]}
            rotation={[0, -radians, 0.5]}
          >
            <boxGeometry args={[0.05, 0.38, 0.22]} />
            <meshStandardMaterial color="#d5dee8" metalness={0.45} roughness={0.32} />
          </mesh>
        );
      })}
      <mesh position={[0, -0.32, 0]}>
        <cylinderGeometry args={[0.12, 0.18, 0.18, 20]} />
        <meshStandardMaterial color="#1f2937" metalness={0.8} roughness={0.28} />
      </mesh>
    </group>
  );
}

function Flames({ active, reducedMotion }: { active: boolean; reducedMotion: boolean }) {
  const ref = useRef<Group>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const flicker = reducedMotion ? 1 : 0.78 + Math.sin(clock.elapsedTime * 36) * 0.22;
    const power = active ? 1.45 : 0.62;
    ref.current.scale.set(power, power * flicker, power);
  });

  return (
    <group ref={ref} position={[0, -0.48, 0]} rotation={[Math.PI, 0, 0]}>
      <mesh>
        <coneGeometry args={[0.16, 0.85, 16]} />
        <meshBasicMaterial color="#ff9a1a" transparent opacity={0.92} />
      </mesh>
      <mesh position={[0, 0.12, 0]}>
        <coneGeometry args={[0.08, 0.42, 12]} />
        <meshBasicMaterial color="#fff4c8" />
      </mesh>
      <pointLight color="#ff7a18" intensity={active ? 22 : 8} distance={7} />
      <Sparkles
        count={reducedMotion ? 6 : 28}
        scale={[0.35, 1.1, 0.35]}
        size={4}
        color="#ffb020"
        speed={reducedMotion ? 0 : 2.4}
        position={[0, 0.35, 0]}
      />
    </group>
  );
}
