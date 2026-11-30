"use client";

import { useEffect, useState } from "react";
import { Playfield, StakePanel } from "@/shared/game-container/playfield";
import { playSound } from "@/shared/audio/engine";
import { useDemoSession } from "@/shared/demo-state/session";
import { assets } from "@/games/tower/config";
import { TOWER_DOORS, TOWER_FLOORS, hazardDoor, towerMultiplier } from "@/games/tower/logic";

export default function TowerDemo({ onReady }: { onReady: () => void; reducedMotion: boolean }) {
  const session = useDemoSession();
  const [floor, setFloor] = useState(0);
  const [hazard, setHazard] = useState<number | null>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const [stake, setStake] = useState(0);
  const [note, setNote] = useState<string | null>(null);
  const playing = stake > 0 && hazard !== null && picked === null;

  useEffect(() => {
    onReady();
  }, [onReady]);

  function start(amount: number) {
    if (stake > 0) return;
    if (!session.stake(amount)) {
      setNote("Not enough virtual credits for that stake.");
      return;
    }
    setStake(amount);
    setFloor(0);
    setPicked(null);
    setHazard(hazardDoor(Math.random));
    setNote("Choose a door. One door on this floor fails.");
    playSound("click");
  }

  function choose(door: number) {
    if (!playing || hazard === null) return;
    setPicked(door);
    if (door === hazard) {
      session.payout(0);
      setStake(0);
      setNote("The door failed. The virtual stake is not returned.");
      playSound("lose");
      return;
    }
    const cleared = floor + 1;
    const multiplier = towerMultiplier(cleared);
    playSound("tick");
    if (cleared >= TOWER_FLOORS) {
      const payout = Math.floor(stake * multiplier);
      session.payout(payout);
      setStake(0);
      setNote(`The spire is clear at ${multiplier.toFixed(2)}×. ${payout} virtual credits were added.`);
      playSound("win");
      return;
    }
    setFloor(cleared);
    setPicked(null);
    setHazard(hazardDoor(Math.random));
    setNote(`Floor ${cleared} cleared. Current return ${multiplier.toFixed(2)}×.`);
  }

  function bank() {
    if (stake <= 0 || floor === 0) return;
    const multiplier = towerMultiplier(floor);
    const payout = Math.floor(stake * multiplier);
    session.payout(payout);
    setStake(0);
    setHazard(null);
    setNote(`Climb banked at ${multiplier.toFixed(2)}×. ${payout} virtual credits were added.`);
    playSound("win");
  }

  return (
    <Playfield
      image={assets.cover}
      visual={
        <div className="flex h-full flex-col items-center justify-center gap-4 p-6">
          <p className="text-sm text-white/70">Floor {Math.min(floor + 1, TOWER_FLOORS)} of {TOWER_FLOORS}</p>
          <div className="grid w-full max-w-md grid-cols-3 gap-3">
            {Array.from({ length: TOWER_DOORS }, (_, door) => (
              <button
                key={door}
                type="button"
                disabled={!playing}
                onClick={() => choose(door)}
                className="h-28 rounded-[22px] bg-black/45 text-sm ring-1 ring-amber-100/30"
              >
                Door {door + 1}
              </button>
            ))}
          </div>
        </div>
      }
      aside={
        <StakePanel
          accent="#f5c16c"
          busy={stake > 0}
          disabled={stake > 0}
          playLabel={stake > 0 ? "Climbing" : "Begin climb"}
          onPlay={start}
          note={note}
          extra={
            stake > 0 && floor > 0 ? (
              <button type="button" onClick={bank} className="h-12 rounded-full bg-white text-sm font-semibold text-black">
                Bank climb
              </button>
            ) : null
          }
        />
      }
    />
  );
}
