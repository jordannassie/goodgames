"use client";

import { useEffect, useState } from "react";
import { Playfield, StakePanel } from "@/shared/game-container/playfield";
import { playSound } from "@/shared/audio/engine";
import { useDemoSession } from "@/shared/demo-state/session";
import { assets } from "@/games/gold-rush/config";
import { layClaim, RUSH_CELLS, rushMultiplier, type ClaimCell } from "@/games/gold-rush/logic";

export default function GoldRushDemo({ onReady }: { onReady: () => void; reducedMotion: boolean }) {
  const session = useDemoSession();
  const [claim, setClaim] = useState<ClaimCell[] | null>(null);
  const [opened, setOpened] = useState<number[]>([]);
  const [stake, setStake] = useState(0);
  const [note, setNote] = useState<string | null>(null);
  const gold = opened.filter((index) => claim?.[index] === "gold").length;

  useEffect(() => {
    onReady();
  }, [onReady]);

  function start(amount: number) {
    if (claim) return;
    if (!session.stake(amount)) {
      setNote("Not enough virtual credits for that stake.");
      return;
    }
    setClaim(layClaim(Math.random));
    setOpened([]);
    setStake(amount);
    setNote("Dig for gold. A cave-in ends the shift and keeps the gold already found.");
    playSound("click");
  }

  function settle(found: number, message: string) {
    const payout = Math.floor(stake * rushMultiplier(found));
    session.payout(payout);
    setClaim(null);
    setNote(`${message} ${payout} virtual credits were added.`);
    playSound(found > 0 ? "win" : "lose");
  }

  function dig(index: number) {
    if (!claim || opened.includes(index)) return;
    const next = [...opened, index];
    setOpened(next);
    const cell = claim[index];
    const found = next.filter((cellIndex) => claim[cellIndex] === "gold").length;
    if (cell === "cave") {
      settle(found, "A cave-in ended the shift.");
      return;
    }
    playSound("tick");
    if (next.length === RUSH_CELLS) {
      settle(found, "The claim is fully dug.");
    }
  }

  return (
    <Playfield
      image={assets.cover}
      visual={
        <div className="flex h-full items-center justify-center p-4">
          <div className="grid w-full max-w-[420px] grid-cols-4 gap-2">
            {Array.from({ length: RUSH_CELLS }, (_, index) => {
              const shown = opened.includes(index);
              const cell = claim?.[index];
              return (
                <button
                  key={index}
                  type="button"
                  disabled={!claim || shown}
                  onClick={() => dig(index)}
                  className={`aspect-square rounded-2xl text-sm ${
                    shown
                      ? cell === "gold"
                        ? "bg-amber-300 text-amber-950"
                        : cell === "cave"
                          ? "bg-rose-500"
                          : "bg-stone-500/70"
                      : "bg-black/45 ring-1 ring-amber-100/20"
                  }`}
                  aria-label={`Dig cell ${index + 1}`}
                >
                  {shown ? (cell === "gold" ? "Gold" : cell === "cave" ? "Cave" : "Stone") : ""}
                </button>
              );
            })}
          </div>
        </div>
      }
      aside={
        <StakePanel
          accent="#f0b429"
          busy={Boolean(claim)}
          disabled={Boolean(claim)}
          playLabel={claim ? "Digging" : "Open shift"}
          onPlay={start}
          note={note ?? (claim ? `${gold} gold found. Current return ${rushMultiplier(gold).toFixed(2)}×.` : null)}
          extra={
            claim ? (
              <button type="button" onClick={() => settle(gold, "Shift ended.")} className="h-12 rounded-full bg-white text-sm font-semibold text-black">
                End shift
              </button>
            ) : null
          }
        />
      }
    />
  );
}
