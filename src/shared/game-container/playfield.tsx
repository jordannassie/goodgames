"use client";

import Image from "next/image";
import { brand } from "@/config/brand";
import { formatCredits, stakePresets } from "@/shared/accessibility";
import { useDemoSession } from "@/shared/demo-state/session";
import { useState } from "react";

export function Playfield({
  image,
  visual,
  aside,
  showImage = true,
}: {
  image: string;
  visual: React.ReactNode;
  aside: React.ReactNode;
  showImage?: boolean;
}) {
  return (
    <div className="flex h-full min-h-0 flex-col lg:flex-row">
      <div className="relative min-h-[320px] flex-1">
        {showImage ? (
          <Image src={image} alt="" fill priority className="object-cover" sizes="(min-width: 1024px) 70vw, 100vw" />
        ) : (
          <div className="absolute inset-0 bg-[#090b12]" />
        )}
        <div className="absolute inset-0 bg-[#070b18]/45" />
        <div className="absolute inset-0">{visual}</div>
      </div>
      <aside className="flex w-full shrink-0 flex-col gap-4 border-t border-white/10 bg-[#0c1224] p-4 lg:w-[320px] lg:border-t-0 lg:border-l lg:p-5">
        {aside}
        <p className="text-[11px] leading-5 text-white/45">{brand.simulationLabel}</p>
      </aside>
    </div>
  );
}

export function StakePanel({
  accent,
  playLabel,
  busy,
  onPlay,
  note,
  extra,
  disabled = false,
}: {
  accent: string;
  playLabel: string;
  busy: boolean;
  onPlay: (stake: number) => void;
  note?: string | null;
  extra?: React.ReactNode;
  disabled?: boolean;
}) {
  const session = useDemoSession();
  const [stake, setStake] = useState<number>(25);
  const ready = !busy && !disabled && !session.busy && stake <= session.balance;

  return (
    <div className="flex flex-col gap-4 border-t-2 pt-1" style={{ borderColor: accent }}>
      <div>
        <p className="text-[11px] font-semibold tracking-[0.18em] text-white/45 uppercase">Virtual balance</p>
        <p className="mt-1 font-display text-3xl tabular-nums" aria-live="polite">
          {formatCredits(session.balance)}
        </p>
      </div>
      <div>
        <p className="text-[11px] font-semibold tracking-[0.18em] text-white/45 uppercase">Virtual stake</p>
        <div className="mt-2 grid grid-cols-4 gap-2">
          {stakePresets.map((amount) => (
            <button
              key={amount}
              type="button"
              onClick={() => setStake(amount)}
              className={`h-10 rounded-xl text-sm tabular-nums ${
                stake === amount ? "bg-[#4cc9ff] font-semibold text-[#041018]" : "bg-white/6 text-white ring-1 ring-white/10"
              }`}
              aria-pressed={stake === amount}
            >
              {amount}
            </button>
          ))}
        </div>
      </div>
      {extra}
      <button
        type="button"
        disabled={!ready}
        onClick={() => onPlay(stake)}
        className="h-12 rounded-full bg-[#f5c518] text-sm font-bold text-[#1a1403] disabled:opacity-40"
      >
        {playLabel}
      </button>
      {note ? (
        <p className="rounded-2xl bg-white/6 px-3 py-2 text-sm leading-6 text-white/80" role="status">
          {note}
        </p>
      ) : null}
    </div>
  );
}
