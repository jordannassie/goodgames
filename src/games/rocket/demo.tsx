"use client";

import { Canvas } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import { formatCredits, stakePresets } from "@/shared/accessibility";
import { playSound } from "@/shared/audio/engine";
import { useDemoSession } from "@/shared/demo-state/session";
import { FlightGraph, missionPhaseIndex, missionPhases } from "@/games/rocket/flight-graph";
import { flightApex, flightDurationMs, multiplierAt } from "@/games/rocket/logic";
import { LiftoffScene } from "@/games/rocket/scene";

type RoundChip = { id: number; multiplier: number; returned: boolean };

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
  const [samples, setSamples] = useState<number[]>([1]);
  const [note, setNote] = useState<string | null>(null);
  const [stake, setStake] = useState(100);
  const [lockedStake, setLockedStake] = useState(100);
  const [history, setHistory] = useState<RoundChip[]>([]);
  const flight = useRef<{ apex: number; started: number; stake: number } | null>(null);
  const settled = useRef(false);
  const multiplierRef = useRef(1);
  const sampleClock = useRef(0);
  const roundId = useRef(0);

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
      if (now - sampleClock.current > 90) {
        sampleClock.current = now;
        setSamples((previous) => [...previous, value].slice(-90));
      }
      if (elapsed >= flightDurationMs(current.apex)) {
        settled.current = true;
        payoutRef.current(0);
        playSound("lose");
        setPhase("done");
        setNote("The flight reached its apex. The virtual stake is not returned.");
        setHistory((previous) => [{ id: roundId.current, multiplier: current.apex, returned: false }, ...previous].slice(0, 12));
        return;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [phase]);

  function launch() {
    if (phase === "flying") return;
    if (!session.stake(stake)) {
      setNote("Not enough virtual credits for that stake.");
      return;
    }
    roundId.current += 1;
    setLockedStake(stake);
    settled.current = false;
    flight.current = { apex: flightApex(Math.random()), started: performance.now(), stake };
    multiplierRef.current = 1;
    sampleClock.current = 0;
    setMultiplier(1);
    setAltitude(0);
    setSamples([1]);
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
    setHistory((previous) => [{ id: roundId.current, multiplier: returned, returned: true }, ...previous].slice(0, 12));
  }

  const flying = phase === "flying";
  const phaseIndex = missionPhaseIndex(multiplier, flying);
  const returnCredits = Math.floor(lockedStake * multiplier);
  const sceneAltitude = Math.round(1200 + altitude * 42000);
  const sceneSpeed = Math.round(420 + altitude * 8600);
  const status = flying ? "Mission in progress" : phase === "done" ? "Mission complete" : "Ready for launch";

  return (
    <div className="flex h-full min-h-0 flex-col bg-[#070b18]">
      <div className="flex items-center gap-2 overflow-x-auto border-b border-white/10 px-3 py-2">
        <span className="shrink-0 text-[10px] font-bold tracking-[0.16em] text-white/45 uppercase">This session</span>
        {history.length === 0 ? (
          <span className="text-xs text-white/40">Completed flights appear here.</span>
        ) : (
          history.map((round) => (
            <span
              key={round.id}
              className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-bold tabular-nums ${
                round.returned ? "bg-emerald-500/20 text-emerald-300" : "bg-white/8 text-white/55"
              }`}
            >
              {round.multiplier.toFixed(2)}×
            </span>
          ))
        )}
      </div>

      <div className="relative min-h-[340px] flex-1">
        <Canvas camera={{ position: [1.2, 0.8, 6.6], fov: 42 }} dpr={[1, 1.6]} gl={{ antialias: true }}>
          <LiftoffScene altitude={altitude} flying={flying} reducedMotion={reducedMotion} />
        </Canvas>

        <div className="pointer-events-none absolute top-4 left-4 max-w-[70%]">
          <p className="text-[11px] font-bold tracking-[0.28em] text-white/70">LIFTOFF</p>
          <p className="font-display text-6xl leading-none text-white tabular-nums drop-shadow-[0_8px_24px_rgba(0,0,0,0.55)] sm:text-7xl" aria-live="polite">
            {multiplier.toFixed(2)}×
          </p>
          <p className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            {status}
          </p>
          <p className="mt-1 text-xs text-white/70">
            Visual altitude {sceneAltitude.toLocaleString()} m · Visual speed {sceneSpeed.toLocaleString()} km/h
          </p>
        </div>

        <ol className="pointer-events-none absolute top-4 right-3 hidden w-36 flex-col gap-2 md:flex">
          {missionPhases.map((item, index) => {
            const reached = index <= phaseIndex && (flying || index === 0);
            const current = index === phaseIndex && flying;
            return (
              <li key={item.label} className="flex items-center justify-end gap-2 text-xs">
                <span className={current ? "font-bold text-white" : reached ? "text-emerald-300" : "text-white/35"}>
                  {item.label}
                </span>
                <span
                  className={`h-3 w-3 rounded-full ring-2 ${
                    current ? "bg-[#4cc9ff] ring-[#4cc9ff]" : reached ? "bg-emerald-400 ring-emerald-400" : "bg-transparent ring-white/25"
                  }`}
                />
              </li>
            );
          })}
        </ol>

        <div className="pointer-events-none absolute inset-x-3 bottom-2 h-24 sm:h-28">
          <FlightGraph samples={samples} />
        </div>
      </div>

      <div className="grid gap-3 border-t border-white/10 bg-[#0b1224] p-3 lg:grid-cols-[minmax(0,280px)_1fr_minmax(220px,280px)]">
        <div className="rounded-2xl bg-[#121a30] p-3 ring-1 ring-white/10">
          <div className="flex items-center justify-between text-[11px] font-bold tracking-[0.14em] text-white/45 uppercase">
            <span>Virtual stake</span>
            <span>{formatCredits(session.balance)} credits</span>
          </div>
          <div className="mt-2 flex items-center gap-2">
            <button type="button" className="h-10 w-10 rounded-xl bg-white/8" onClick={() => setStake((value) => Math.max(10, value - 10))} aria-label="Decrease stake" disabled={flying}>
              −
            </button>
            <p className="flex-1 text-center font-display text-2xl tabular-nums">{stake.toFixed(2)}</p>
            <button type="button" className="h-10 w-10 rounded-xl bg-white/8" onClick={() => setStake((value) => value + 10)} aria-label="Increase stake" disabled={flying}>
              +
            </button>
          </div>
          <div className="mt-2 grid grid-cols-4 gap-2">
            {stakePresets.map((amount) => (
              <button
                key={amount}
                type="button"
                disabled={flying}
                onClick={() => setStake(amount)}
                className={`h-8 rounded-lg text-xs tabular-nums ${stake === amount ? "bg-[#4cc9ff] text-[#041018]" : "bg-white/6 text-white"}`}
                aria-pressed={stake === amount}
              >
                {amount}
              </button>
            ))}
          </div>
        </div>

        {flying ? (
          <button type="button" onClick={land} className="flex h-20 flex-col items-center justify-center rounded-2xl bg-[#3ddc6a] text-[#06210f] hover:bg-[#67ee90]">
            <span className="text-sm font-black tracking-[0.18em]">RETURN</span>
            <span className="font-display text-2xl">{returnCredits.toLocaleString()} credits</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={launch}
            disabled={session.busy || stake > session.balance}
            className="flex h-20 flex-col items-center justify-center rounded-2xl bg-[#f5c518] text-[#1a1403] hover:bg-[#ffd84a] disabled:opacity-40"
          >
            <span className="text-sm font-black tracking-[0.18em]">LAUNCH</span>
            <span className="text-xs font-semibold">Virtual credits only</span>
          </button>
        )}

        <div className="rounded-2xl bg-[#121a30] p-3 text-xs leading-5 text-white/60 ring-1 ring-white/10">
          <p>{note ?? "The flight length is chosen on this device at launch and revealed when the flight ends."}</p>
          <p className="mt-2 text-white/40">Scene altitude and speed are visual scales for this demonstration.</p>
        </div>
      </div>
    </div>
  );
}
