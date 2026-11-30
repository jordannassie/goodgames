"use client";

import { useEffect, useState } from "react";
import { Playfield, StakePanel } from "@/shared/game-container/playfield";
import { playSound } from "@/shared/audio/engine";
import { useDemoSession } from "@/shared/demo-state/session";
import { assets } from "@/games/mines/config";
import { gemMultiplier, MINES_GRID, placeHazards } from "@/games/mines/logic";

const FRACTURES = [3, 5, 8];

export default function MinesDemo({ onReady }: { onReady: () => void; reducedMotion: boolean }) {
  const session = useDemoSession();
  const [fractures, setFractures] = useState(3);
  const [hazards, setHazards] = useState<number[]>([]);
  const [open, setOpen] = useState<number[]>([]);
  const [stake, setStake] = useState(0);
  const [note, setNote] = useState<string | null>(null);
  const playing = stake > 0;

  useEffect(() => {
    onReady();
  }, [onReady]);

  function start(amount: number) {
    if (playing) return;
    if (!session.stake(amount)) {
      setNote("Not enough virtual credits for that stake.");
      return;
    }
    setHazards(placeHazards(fractures, Math.random));
    setOpen([]);
    setStake(amount);
    setNote("The survey is live. Bank the crystals before a fracture.");
    playSound("click");
  }

  function reveal(index: number) {
    if (!playing || open.includes(index)) return;
    if (hazards.includes(index)) {
      setOpen((current) => [...current, index]);
      session.payout(0);
      setStake(0);
      setNote("A fracture ended the survey. The virtual stake is not returned.");
      playSound("lose");
      return;
    }
    const next = [...open, index];
    setOpen(next);
    playSound("tick");
    const multiplier = gemMultiplier(next.length, hazards.length || fractures);
    setNote(`${next.length} crystals. Current return ${multiplier.toFixed(2)}×.`);
  }

  function bank() {
    if (!playing) return;
    const multiplier = gemMultiplier(open.length, hazards.length || fractures);
    const payout = open.length === 0 ? stake : Math.floor(stake * multiplier);
    session.payout(payout);
    setStake(0);
    setNote(`Survey banked at ${multiplier.toFixed(2)}×. ${payout} virtual credits were added.`);
    playSound("win");
  }

  return (
    <Playfield
      image={assets.cover}
      visual={
        <div className="flex h-full items-center justify-center p-4">
          <div className="grid w-full max-w-[420px] grid-cols-5 gap-2">
            {Array.from({ length: MINES_GRID }, (_, index) => {
              const shown = open.includes(index) || (!playing && hazards.includes(index) && open.length > 0);
              const isHazard = hazards.includes(index);
              return (
                <button
                  key={index}
                  type="button"
                  disabled={!playing || open.includes(index)}
                  onClick={() => reveal(index)}
                  className={`aspect-square rounded-2xl text-lg ${
                    shown
                      ? isHazard
                        ? "bg-rose-500/80"
                        : "bg-emerald-300 text-emerald-950"
                      : "bg-black/45 ring-1 ring-white/15"
                  }`}
                  aria-label={`Tile ${index + 1}`}
                >
                  {shown ? (isHazard ? "×" : "◆") : ""}
                </button>
              );
            })}
          </div>
        </div>
      }
      aside={
        <StakePanel
          accent="#3ddc84"
          busy={playing}
          disabled={playing}
          playLabel={playing ? "Surveying" : "Start survey"}
          onPlay={start}
          note={note}
          extra={
            <div className="space-y-3">
              <div className="grid grid-cols-3 gap-2">
                {FRACTURES.map((count) => (
                  <button
                    key={count}
                    type="button"
                    disabled={playing}
                    onClick={() => setFractures(count)}
                    className={`h-10 rounded-xl text-sm ${fractures === count ? "bg-white text-black" : "bg-white/6 ring-1 ring-white/10"}`}
                  >
                    {count} fractures
                  </button>
                ))}
              </div>
              {playing ? (
                <button type="button" onClick={bank} className="h-12 w-full rounded-full bg-white text-sm font-semibold text-black">
                  Bank crystals
                </button>
              ) : null}
            </div>
          }
        />
      }
    />
  );
}
