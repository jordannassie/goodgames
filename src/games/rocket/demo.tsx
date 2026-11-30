"use client";

import { Stars, useGLTF } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useEffect, useRef, useState } from "react";
import type { Group } from "three";
import { Playfield, StakePanel } from "@/shared/game-container/playfield";
import { probeAsset } from "@/shared/asset-loading";
import { playSound } from "@/shared/audio/engine";
import { Planet } from "@/shared/graphics/planet";
import { useDemoSession } from "@/shared/demo-state/session";
import { assets } from "@/games/rocket/config";
import { flightApex, flightDurationMs, multiplierAt } from "@/games/rocket/logic";

export default function RocketDemo({
  onReady,
  reducedMotion,
}: {
  onReady: () => void;
  reducedMotion: boolean;
}) {
  const session = useDemoSession();
  const payoutRef = useRef(session.payout);
  useEffect(() => {
    payoutRef.current = session.payout;
  });
  const [phase, setPhase] = useState<"idle" | "flying" | "done">("idle");
  const [multiplier, setMultiplier] = useState(1);
  const [altitude, setAltitude] = useState(0);
  const [note, setNote] = useState<string | null>(null);
  const flight = useRef<{ apex: number; started: number; stake: number } | null>(null);
  const settled = useRef(false);
  const multiplierRef = useRef(1);

  useEffect(() => {
    onReady();
  }, [onReady]);

  useEffect(() => {
    if (phase !== "flying") return;
    let frame = 0;
    const tick = (now: number) => {
      const current = flight.current;
      if (!current || settled.current) return;
      const elapsed = now - current.started;
      const value = multiplierAt(elapsed, current.apex);
      multiplierRef.current = value;
      setMultiplier(value);
      setAltitude(Math.min(1, elapsed / flightDurationMs(current.apex)));
      if (elapsed >= flightDurationMs(current.apex)) {
        settled.current = true;
        payoutRef.current(0);
        playSound("lose");
        setPhase("done");
        setNote("The flight reached its apex. The virtual stake is not returned.");
        return;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [phase]);

  function launch(stake: number) {
    if (phase === "flying") return;
    if (!session.stake(stake)) {
      setNote("Not enough virtual credits for that stake.");
      return;
    }
    settled.current = false;
    flight.current = { apex: flightApex(Math.random()), started: performance.now(), stake };
    multiplierRef.current = 1;
    setMultiplier(1);
    setAltitude(0);
    setNote(null);
    setPhase("flying");
    playSound("click");
  }

  function land() {
    const current = flight.current;
    if (!current || phase !== "flying" || settled.current) return;
    settled.current = true;
    const returned = multiplierRef.current;
    const payout = Math.floor(current.stake * returned);
    payoutRef.current(payout);
    playSound("win");
    setPhase("done");
    setNote(`Returned at ${returned.toFixed(2)}×. ${payout} virtual credits were added.`);
  }

  return (
    <Playfield
      image={assets.cover}
      showImage={false}
      visual={
        <div className="relative h-full w-full">
          <Canvas camera={{ position: [0, 0.35, 5.4], fov: 42 }} dpr={[1, 1.5]}>
            <color attach="background" args={["#070814"]} />
            <ambientLight intensity={0.45} />
            <directionalLight position={[4, 3, 5]} intensity={2.3} />
            <pointLight position={[-2.2, 0.4, 3]} color="#67e8f9" intensity={16} />
            <Stars radius={90} depth={40} count={reducedMotion ? 500 : 1600} factor={3} fade speed={reducedMotion ? 0 : 0.45} />
            <group position={[0, -1.85, -0.2]}>
              <Planet radius={1.55} />
            </group>
            <Suspense fallback={null}>
              <Craft altitude={altitude} reducedMotion={reducedMotion} />
            </Suspense>
          </Canvas>
          <div className="pointer-events-none absolute inset-x-0 top-6 text-center">
            <p className="text-[11px] tracking-[0.22em] text-white/55 uppercase">Ascent</p>
            <p className="font-display text-6xl tabular-nums md:text-7xl" aria-live="polite">
              {multiplier.toFixed(2)}×
            </p>
          </div>
        </div>
      }
      aside={
        <StakePanel
          accent="#3ee0c5"
          busy={phase === "flying"}
          disabled={phase === "flying"}
          playLabel={phase === "flying" ? "In flight" : "Launch"}
          onPlay={launch}
          note={note}
          extra={
            phase === "flying" ? (
              <button type="button" onClick={land} className="h-12 rounded-full bg-white text-sm font-semibold text-black">
                Return
              </button>
            ) : (
              <p className="text-xs leading-5 text-white/50">
                The flight length is chosen on this device at launch and revealed when the flight ends.
              </p>
            )
          }
        />
      }
    />
  );
}

function Craft({ altitude, reducedMotion }: { altitude: number; reducedMotion: boolean }) {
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
    const bob = reducedMotion ? 0 : Math.sin(clock.elapsedTime * 1.5) * 0.045;
    ref.current.position.y = -0.2 + altitude * 1.55 + bob;
    ref.current.rotation.z = reducedMotion ? 0.08 : Math.sin(clock.elapsedTime * 0.7) * 0.08;
  });

  return (
    <group ref={ref} position={[0.4, 0, 0]}>
      {hasModel ? <ImportedCraft /> : <PlaceholderCraft />}
    </group>
  );
}

function ImportedCraft() {
  const gltf = useGLTF(assets.model);
  return <primitive object={gltf.scene} />;
}

function PlaceholderCraft() {
  return (
    <group rotation={[0.2, 0.8, 0.15]} scale={0.7}>
      <mesh rotation={[0, 0, 0.15]}>
        <capsuleGeometry args={[0.18, 1.05, 8, 24]} />
        <meshStandardMaterial color="#c7865a" metalness={0.9} roughness={0.22} />
      </mesh>
      <mesh position={[0, -0.15, 0.16]}>
        <sphereGeometry args={[0.1, 20, 20]} />
        <meshStandardMaterial color="#b7fff4" emissive="#67e8f9" emissiveIntensity={1.4} />
      </mesh>
      <mesh position={[0, -0.72, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.34, 0.045, 16, 40]} />
        <meshStandardMaterial color="#7ef3e0" emissive="#22d3ee" emissiveIntensity={2.4} />
      </mesh>
      <mesh position={[0, -0.95, 0]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color="#67e8f9" emissive="#22d3ee" emissiveIntensity={3} />
      </mesh>
    </group>
  );
}
