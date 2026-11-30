"use client";

import { useEffect, useRef, useState } from "react";
import { Playfield, StakePanel } from "@/shared/game-container/playfield";
import { playSound } from "@/shared/audio/engine";
import { useDemoSession } from "@/shared/demo-state/session";
import { assets } from "@/games/jungle-run/config";
import { runMultiplier } from "@/games/jungle-run/logic";

type Obstacle = { id: number; lane: number; y: number };

export default function JungleRunDemo({ onReady }: { onReady: () => void; reducedMotion: boolean }) {
  const session = useDemoSession();
  const [running, setRunning] = useState(false);
  const [lane, setLane] = useState(1);
  const [obstacles, setObstacles] = useState<Obstacle[]>([]);
  const [distance, setDistance] = useState(0);
  const [note, setNote] = useState<string | null>(null);
  const laneRef = useRef(1);
  const distanceRef = useRef(0);
  const obstaclesRef = useRef<Obstacle[]>([]);
  const stakeRef = useRef(0);
  const idRef = useRef(0);
  const settled = useRef(false);
  const payoutRef = useRef(session.payout);
  payoutRef.current = session.payout;

  useEffect(() => {
    onReady();
  }, [onReady]);

  const runningRef = useRef(false);
  const bankRef = useRef<() => void>(() => undefined);

  useEffect(() => {
    runningRef.current = running;
  });

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "ArrowLeft") move(-1);
      if (event.key === "ArrowRight") move(1);
      if (event.key === " " && runningRef.current) {
        event.preventDefault();
        bankRef.current();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!running) return;
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(34, now - last);
      last = now;
      distanceRef.current += dt * 0.09;
      setDistance(distanceRef.current);
      obstaclesRef.current = obstaclesRef.current
        .map((item) => ({ ...item, y: item.y + dt * 0.00062 }))
        .filter((item) => item.y < 1.2);
      if (Math.random() < 0.018) {
        obstaclesRef.current.push({ id: idRef.current++, lane: Math.floor(Math.random() * 3), y: -0.12 });
      }
      const hit = obstaclesRef.current.some((item) => item.lane === laneRef.current && item.y > 0.78 && item.y < 0.96);
      setObstacles([...obstaclesRef.current]);
      if (hit) {
        finish(0, "Kiri hit a stonefall. The virtual stake is not returned.", "lose");
        return;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [running]);

  function move(direction: number) {
    const next = Math.min(2, Math.max(0, laneRef.current + direction));
    laneRef.current = next;
    setLane(next);
  }

  function start(stake: number) {
    if (running) return;
    if (!session.stake(stake)) {
      setNote("Not enough virtual credits for that stake.");
      return;
    }
    settled.current = false;
    stakeRef.current = stake;
    distanceRef.current = 0;
    obstaclesRef.current = [];
    setDistance(0);
    setObstacles([]);
    setRunning(true);
    setNote("Switch lanes. Press space, or Bank, to keep the distance.");
    playSound("click");
  }

  function finish(payout: number, message: string, sound: "win" | "lose") {
    if (settled.current) return;
    settled.current = true;
    payoutRef.current(payout);
    setRunning(false);
    setNote(message);
    playSound(sound);
  }

  function bank() {
    if (!runningRef.current) return;
    const multiplier = runMultiplier(distanceRef.current);
    finish(
      Math.floor(stakeRef.current * multiplier),
      `Distance banked at ${multiplier.toFixed(2)}×. ${Math.floor(stakeRef.current * multiplier)} virtual credits were added.`,
      "win",
    );
  }

  useEffect(() => {
    bankRef.current = bank;
  });

  return (
    <Playfield
      image={assets.cover}
      visual={
        <div className="flex h-full flex-col items-center justify-center gap-4 p-4">
          <p className="text-sm text-white/70">Distance {Math.floor(distance)} · {runMultiplier(distance).toFixed(2)}×</p>
          <div className="grid h-80 w-full max-w-md grid-cols-3 gap-2">
            {[0, 1, 2].map((column) => (
              <div key={column} className="relative overflow-hidden rounded-2xl bg-black/35 ring-1 ring-white/10">
                {obstacles
                  .filter((item) => item.lane === column)
                  .map((item) => (
                    <span
                      key={item.id}
                      className="absolute right-3 left-3 h-8 rounded-lg bg-stone-200/90"
                      style={{ top: `${item.y * 100}%` }}
                    />
                  ))}
                {lane === column ? (
                  <span className="absolute bottom-4 left-1/2 h-10 w-10 -translate-x-1/2 rounded-full bg-emerald-300" />
                ) : null}
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <button type="button" className="h-10 rounded-full bg-white/10 px-4 text-sm" onClick={() => move(-1)}>Left</button>
            <button type="button" className="h-10 rounded-full bg-white/10 px-4 text-sm" onClick={() => move(1)}>Right</button>
            {running ? <button type="button" className="h-10 rounded-full bg-white px-4 text-sm font-semibold text-black" onClick={bank}>Bank</button> : null}
          </div>
        </div>
      }
      aside={
        <StakePanel
          accent="#4ade80"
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
