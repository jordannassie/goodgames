"use client";

import { useEffect, useState } from "react";
import { Playfield, StakePanel } from "@/shared/game-container/playfield";
import { playSound } from "@/shared/audio/engine";
import { useDemoSession } from "@/shared/demo-state/session";
import { assets } from "@/games/wheel/config";
import { WHEEL_SEGMENTS, wheelIndex } from "@/games/wheel/logic";

export default function WheelDemo({
  onReady,
  reducedMotion,
}: {
  onReady: () => void;
  reducedMotion: boolean;
}) {
  const session = useDemoSession();
  const [rotation, setRotation] = useState(0);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  const gradient = `conic-gradient(${WHEEL_SEGMENTS.map((segment, index) => {
    const start = (index / WHEEL_SEGMENTS.length) * 360;
    const end = ((index + 1) / WHEEL_SEGMENTS.length) * 360;
    return `${segment.color} ${start}deg ${end}deg`;
  }).join(", ")})`;

  useEffect(() => {
    onReady();
  }, [onReady]);

  function spin(stake: number) {
    if (busy) return;
    if (!session.stake(stake)) {
      setNote("Not enough virtual credits for that stake.");
      return;
    }
    const index = wheelIndex(Math.random());
    const segment = WHEEL_SEGMENTS[index];
    const slice = 360 / WHEEL_SEGMENTS.length;
    const landing = 360 * (reducedMotion ? 1 : 5) + (360 - (index * slice + slice / 2));
    setBusy(true);
    setRotation((current) => current + landing);
    playSound("click");
    window.setTimeout(() => {
      const payout = Math.floor(stake * segment.multiplier);
      session.payout(payout);
      setBusy(false);
      playSound(payout > 0 ? "win" : "lose");
      setNote(
        payout > 0
          ? `The wheel stopped on ${segment.label}. ${payout} virtual credits were added.`
          : "The wheel stopped on 0×. The virtual stake is not returned.",
      );
    }, reducedMotion ? 200 : 3400);
  }

  return (
    <Playfield
      image={assets.cover}
      showImage={false}
      visual={
        <div className="flex h-full items-center justify-center">
          <div className="relative h-72 w-72 md:h-96 md:w-96">
            <div className="absolute top-0 left-1/2 z-10 h-0 w-0 -translate-x-1/2 border-x-8 border-t-[18px] border-x-transparent border-t-white" />
            <div
              className="h-full w-full rounded-full ring-8 ring-amber-200/70"
              style={{
                background: gradient,
                transform: `rotate(${rotation}deg)`,
                transition: reducedMotion ? "none" : "transform 3.2s cubic-bezier(.15,.7,.1,1)",
              }}
            />
            <div className="absolute inset-[32%] rounded-full bg-[#07080d] ring-4 ring-amber-100/50" />
          </div>
        </div>
      }
      aside={<StakePanel accent="#c084fc" busy={busy} playLabel={busy ? "Spinning" : "Spin"} onPlay={spin} note={note} />}
    />
  );
}
