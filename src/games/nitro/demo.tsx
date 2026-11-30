"use client";

import { useEffect, useRef, useState } from "react";
import { Playfield, StakePanel } from "@/shared/game-container/playfield";
import { playSound } from "@/shared/audio/engine";
import { useDemoSession } from "@/shared/demo-state/session";
import { assets } from "@/games/nitro/config";
import { nitroMultiplier } from "@/games/nitro/logic";

export default function NitroDemo({
  onReady,
  reducedMotion,
}: {
  onReady: () => void;
  reducedMotion: boolean;
}) {
  const session = useDemoSession();
  const [running, setRunning] = useState(false);
  const [marker, setMarker] = useState(0);
  const [note, setNote] = useState<string | null>(null);
  const markerRef = useRef(0);
  const stakeRef = useRef(0);

  useEffect(() => {
    onReady();
  }, [onReady]);

  useEffect(() => {
    if (!running) return;
    let frame = 0;
    const started = performance.now();
    const tick = (now: number) => {
      const offset = Math.sin(((now - started) / 1000) * (reducedMotion ? 0.8 : 2.2));
      markerRef.current = offset;
      setMarker(offset);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reducedMotion, running]);

  function start(stake: number) {
    if (running) return;
    if (!session.stake(stake)) {
      setNote("Not enough virtual credits for that stake.");
      return;
    }
    stakeRef.current = stake;
    setNote("Lock the boost as the marker crosses the gate.");
    setRunning(true);
    playSound("click");
  }

  function lock() {
    if (!running) return;
    const multiplier = nitroMultiplier(markerRef.current);
    const payout = Math.floor(stakeRef.current * multiplier);
    session.payout(payout);
    setRunning(false);
    playSound(payout > 0 ? "win" : "lose");
    setNote(
      payout > 0
        ? `Boost locked at ${multiplier.toFixed(2)}×. ${payout} virtual credits were added.`
        : "The lock missed the gate. The virtual stake is not returned.",
    );
  }

  const position = ((marker + 1) / 2) * 100;

  return (
    <Playfield
      image={assets.cover}
      visual={
        <div className="flex h-full flex-col items-center justify-center gap-8 px-6">
          <p className="text-sm tracking-[0.2em] text-white/60 uppercase">Boost gate</p>
          <div className="relative h-16 w-full max-w-xl rounded-full bg-black/50 ring-1 ring-white/15">
            <div className="absolute inset-y-2 left-[27.5%] w-[45%] rounded-full bg-orange-400/30" />
            <div
              className="absolute top-1/2 h-10 w-10 -translate-y-1/2 rounded-full bg-orange-300 shadow-[0_0_24px_rgba(255,122,47,0.8)]"
              style={{ left: `calc(${position}% - 20px)` }}
            />
          </div>
          {running ? (
            <button type="button" onClick={lock} className="h-14 rounded-full bg-white px-8 font-semibold text-black">
              Lock boost
            </button>
          ) : null}
        </div>
      }
      aside={
        <StakePanel
          accent="#ff7a2f"
          busy={running}
          disabled={running}
          playLabel={running ? "Running" : "Start run"}
          onPlay={start}
          note={note}
        />
      }
    />
  );
}
