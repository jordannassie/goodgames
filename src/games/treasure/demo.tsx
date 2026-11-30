"use client";

import { useEffect, useState } from "react";
import { Playfield, StakePanel } from "@/shared/game-container/playfield";
import { playSound } from "@/shared/audio/engine";
import { useDemoSession } from "@/shared/demo-state/session";
import { assets } from "@/games/treasure/config";
import { shuffleTreasures } from "@/games/treasure/logic";

export default function TreasureDemo({ onReady }: { onReady: () => void; reducedMotion: boolean }) {
  const session = useDemoSession();
  const [open, setOpen] = useState(false);
  const [relics, setRelics] = useState<number[] | null>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const [stake, setStake] = useState(0);
  const [note, setNote] = useState<string | null>(null);

  useEffect(() => {
    onReady();
  }, [onReady]);

  function start(amount: number) {
    if (open) return;
    if (!session.stake(amount)) {
      setNote("Not enough virtual credits for that stake.");
      return;
    }
    setRelics(shuffleTreasures(Math.random));
    setPicked(null);
    setStake(amount);
    setOpen(true);
    setNote("Choose one relic.");
    playSound("click");
  }

  function choose(index: number) {
    if (!open || !relics || picked !== null) return;
    const multiplier = relics[index];
    const payout = Math.floor(stake * multiplier);
    session.payout(payout);
    setPicked(index);
    setOpen(false);
    playSound(payout >= stake ? "win" : "lose");
    setNote(`The relic returned ${multiplier.toFixed(1)}×. ${payout} virtual credits were added.`);
  }

  return (
    <Playfield
      image={assets.cover}
      visual={
        <div className="grid h-full grid-cols-3 items-center gap-3 p-4 md:p-10">
          {[0, 1, 2].map((index) => {
            const revealed = picked !== null && relics;
            return (
              <button
                key={index}
                type="button"
                disabled={!open}
                onClick={() => choose(index)}
                className="aspect-[3/4] rounded-[24px] bg-black/40 text-lg font-semibold ring-1 ring-amber-200/30"
              >
                {revealed ? `${relics[index].toFixed(1)}×` : "Relic"}
              </button>
            );
          })}
        </div>
      }
      aside={<StakePanel accent="#e6b15a" busy={open} disabled={open} playLabel={open ? "Choose a relic" : "Open the hall"} onPlay={start} note={note} />}
    />
  );
}
