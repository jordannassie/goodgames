"use client";

import { useEffect, useState } from "react";
import { Playfield, StakePanel } from "@/shared/game-container/playfield";
import { playSound } from "@/shared/audio/engine";
import { useDemoSession } from "@/shared/demo-state/session";
import { assets } from "@/games/dice/config";
import { diceMultiplier, diceWins } from "@/games/dice/logic";

export default function DiceDemo({ onReady }: { onReady: () => void; reducedMotion: boolean }) {
  const session = useDemoSession();
  const [target, setTarget] = useState(50);
  const [mode, setMode] = useState<"over" | "under">("over");
  const [roll, setRoll] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  const multiplier = diceMultiplier(target, mode);

  useEffect(() => {
    onReady();
  }, [onReady]);

  function play(stake: number) {
    if (busy) return;
    if (!session.stake(stake)) {
      setNote("Not enough virtual credits for that stake.");
      return;
    }
    setBusy(true);
    playSound("click");
    const result = Math.round(Math.random() * 10000) / 100;
    window.setTimeout(() => {
      const win = diceWins(result, target, mode);
      const payout = win ? Math.floor(stake * multiplier) : 0;
      session.payout(payout);
      setRoll(result);
      setBusy(false);
      playSound(win ? "win" : "lose");
      setNote(
        win
          ? `Roll ${result.toFixed(2)} ${mode} ${target}. ${payout} virtual credits were added.`
          : `Roll ${result.toFixed(2)} missed the line. The virtual stake is not returned.`,
      );
    }, 700);
  }

  return (
    <Playfield
      image={assets.cover}
      visual={
        <div className="flex h-full flex-col items-center justify-center text-center">
          <p className="text-[11px] tracking-[0.22em] text-white/55 uppercase">Roll</p>
          <p className="font-display mt-2 text-7xl tabular-nums">{roll === null ? "—" : roll.toFixed(2)}</p>
          <p className="mt-4 text-sm text-white/70">
            {mode === "over" ? "Over" : "Under"} {target} · {multiplier.toFixed(2)}×
          </p>
        </div>
      }
      aside={
        <StakePanel
          accent="#79a8ff"
          busy={busy}
          playLabel={busy ? "Rolling" : "Roll"}
          onPlay={play}
          note={note}
          extra={
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-2">
                {(["over", "under"] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setMode(option)}
                    className={`h-10 rounded-xl text-sm capitalize ${mode === option ? "bg-white text-black" : "bg-white/6 ring-1 ring-white/10"}`}
                  >
                    {option}
                  </button>
                ))}
              </div>
              <label className="block text-xs text-white/60">
                Line {target}
                <input
                  className="mt-2 w-full"
                  type="range"
                  min={5}
                  max={95}
                  value={target}
                  onChange={(event) => setTarget(Number(event.target.value))}
                />
              </label>
            </div>
          }
        />
      }
    />
  );
}
