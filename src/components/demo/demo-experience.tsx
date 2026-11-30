"use client";

import * as Dialog from "@radix-ui/react-dialog";
import {
  ArrowLeft,
  Maximize2,
  Minimize2,
  Settings,
  Volume2,
  VolumeX,
} from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { GameMark } from "@/components/brand/game-mark";
import { brand } from "@/config/brand";
import { getGame } from "@/config/games";
import { formatCredits } from "@/shared/accessibility";
import { setAudioMuted, setAudioVolume } from "@/shared/audio/engine";
import { usePrefersReducedMotion } from "@/shared/animation";
import { DemoSessionProvider, useDemoSession } from "@/shared/demo-state/session";
import { GameErrorBoundary } from "@/shared/errors";
import { useFrameRate } from "@/shared/performance";
import { demoLoaders } from "@/games/registry";

export function DemoExperience({ slug }: { slug: string }) {
  const game = getGame(slug);
  if (!game) return null;

  return (
    <DemoSessionProvider>
      <DemoShell slug={slug} />
    </DemoSessionProvider>
  );
}

function DemoShell({ slug }: { slug: string }) {
  const game = getGame(slug);
  const session = useDemoSession();
  const rootRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [minTimeDone, setMinTimeDone] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [largeText, setLargeText] = useState(false);
  const systemReducedMotion = usePrefersReducedMotion();
  const [motionChoice, setMotionChoice] = useState<boolean | null>(null);
  const reducedMotion = motionChoice ?? systemReducedMotion;
  const [showFps, setShowFps] = useState(false);
  const fps = useFrameRate(showFps);
  const [Demo, setDemo] = useState<React.ComponentType<{ onReady: () => void; reducedMotion: boolean }> | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setMinTimeDone(true), 700);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    let cancelled = false;
    const load = demoLoaders[slug];
    if (!load) return;
    void load().then((module) => {
      if (!cancelled) setDemo(() => module.default);
    });
    return () => {
      cancelled = true;
    };
  }, [slug]);

  const onReady = useCallback(() => setReady(true), []);

  useEffect(() => {
    const onChange = () => setFullscreen(document.fullscreenElement === rootRef.current);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  if (!game) return null;

  async function toggleFullscreen() {
    const node = rootRef.current;
    if (!node) return;
    if (document.fullscreenElement === node) {
      await document.exitFullscreen();
    } else {
      await node.requestFullscreen();
    }
  }

  function toggleMute() {
    const next = !muted;
    setMuted(next);
    setAudioMuted(next);
  }

  const showLoader = !Demo || !ready || !minTimeDone;

  return (
    <div
      ref={rootRef}
      className={`fixed inset-0 z-50 flex flex-col bg-[#070b18] text-white ${largeText ? "text-lg" : ""}`}
    >
      <header className="flex h-14 shrink-0 items-center gap-2 border-b border-white/10 bg-[#080d1c] px-3 md:gap-3 md:px-4">
        <Link
          href={`/games/${game.slug}`}
          className="inline-flex h-9 items-center gap-1.5 rounded-full px-2 text-sm text-white/80 hover:bg-white/6 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span className="hidden sm:inline">Exit</span>
        </Link>
        <GameMark slug={game.slug} className="text-[#f5c518]" />
        <div className="min-w-0">
          <p className="truncate font-display text-sm tracking-wide">{game.title}</p>
        </div>
        <span className="rounded-full bg-[#8b5cf6]/20 px-2 py-1 text-[10px] font-semibold tracking-[0.16em] text-[#ddd6fe] uppercase">
          Simulation
        </span>
        <p className="ml-auto hidden tabular-nums text-sm text-white/80 sm:block" aria-live="polite">
          {formatCredits(session.balance)} virtual credits
        </p>
        <button type="button" className="icon-button" onClick={toggleMute} aria-label={muted ? "Unmute" : "Mute"}>
          {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        </button>
        <button type="button" className="icon-button" onClick={() => setHelpOpen(true)} aria-label="Instructions">
          ?
        </button>
        <button type="button" className="icon-button" onClick={() => setSettingsOpen(true)} aria-label="Settings">
          <Settings className="h-4 w-4" />
        </button>
        <button type="button" className="icon-button" onClick={() => void toggleFullscreen()} aria-label="Fullscreen">
          {fullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
        </button>
      </header>

      <div className="relative min-h-0 flex-1">
        {Demo ? <GameErrorBoundary><Demo onReady={onReady} reducedMotion={reducedMotion} /></GameErrorBoundary> : null}
        {showLoader ? <LoadingPoster title={game.title} cover={game.cover} /> : null}
      </div>

      <footer className="shrink-0 border-t border-white/10 px-4 py-2 text-center text-[11px] leading-5 text-white/50">
        {brand.simulationLabel}
        {showFps ? <span className="ml-3 tabular-nums">{fps} fps</span> : null}
      </footer>

      <Dialog.Root open={settingsOpen} onOpenChange={setSettingsOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[60] bg-black/60" />
          <Dialog.Content className="fixed top-1/2 left-1/2 z-[70] w-[min(440px,calc(100%-2rem))] -translate-x-1/2 -translate-y-1/2 rounded-3xl bg-[#12151d] p-6 ring-1 ring-white/10">
            <Dialog.Title className="font-display text-2xl">Settings</Dialog.Title>
            <Dialog.Description className="mt-2 text-sm text-white/60">
              Accessibility and demonstration preferences for this session.
            </Dialog.Description>
            <div className="mt-5 space-y-4 text-sm">
              <label className="flex items-center justify-between gap-4">
                Volume
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={volume}
                  aria-label="Volume"
                  onChange={(event) => {
                    const next = Number(event.target.value);
                    setVolume(next);
                    setAudioVolume(next);
                    setMuted(next === 0);
                    setAudioMuted(next === 0);
                  }}
                />
              </label>
              <label className="flex items-center justify-between gap-4">
                <span>Reduced motion</span>
                <input
                  type="checkbox"
                  checked={reducedMotion}
                  onChange={(event) => setMotionChoice(event.target.checked)}
                />
              </label>
              <label className="flex items-center justify-between gap-4">
                <span>Larger text</span>
                <input type="checkbox" checked={largeText} onChange={(event) => setLargeText(event.target.checked)} />
              </label>
              <label className="flex items-center justify-between gap-4">
                <span>Show frame rate</span>
                <input type="checkbox" checked={showFps} onChange={(event) => setShowFps(event.target.checked)} />
              </label>
              <button
                type="button"
                className="h-10 rounded-full bg-white/8 px-4 ring-1 ring-white/10 disabled:opacity-40"
                disabled={session.busy}
                onClick={() => session.reset()}
              >
                Reset virtual credits to {formatCredits(brand.startingCredits)}
              </button>
            </div>
            <Dialog.Close className="mt-6 h-10 rounded-full bg-white px-4 text-sm font-medium text-black">
              Done
            </Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      <Dialog.Root open={helpOpen} onOpenChange={setHelpOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[60] bg-black/60" />
          <Dialog.Content className="fixed top-1/2 left-1/2 z-[70] w-[min(480px,calc(100%-2rem))] -translate-x-1/2 -translate-y-1/2 rounded-3xl bg-[#12151d] p-6 ring-1 ring-white/10">
            <Dialog.Title className="font-display text-2xl">{game.title} instructions</Dialog.Title>
            <Dialog.Description className="mt-2 text-sm text-white/60">{brand.simulationLabel}</Dialog.Description>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-6 text-white/80">
              {game.instructions.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <p className="mt-4 text-sm text-white/55">Controls: {game.controls.join(", ")}.</p>
            <Dialog.Close className="mt-6 h-10 rounded-full bg-white px-4 text-sm font-medium text-black">
              Close
            </Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      <style jsx>{`
        .icon-button {
          display: inline-flex;
          height: 2.25rem;
          width: 2.25rem;
          align-items: center;
          justify-content: center;
          border-radius: 999px;
          color: rgba(255, 255, 255, 0.8);
        }
        .icon-button:hover {
          background: rgba(255, 255, 255, 0.06);
          color: white;
        }
      `}</style>
    </div>
  );
}

function LoadingPoster({ title, cover }: { title: string; cover: string }) {
  return (
    <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#070b18]">
      <div
        className="absolute inset-0 opacity-40"
        style={{ backgroundImage: `url(${cover})`, backgroundSize: "cover", backgroundPosition: "center" }}
      />
      <div className="absolute inset-0 bg-[#070b18]/75" />
      <div className="relative text-center">
        <p className="eyebrow">Loading simulation</p>
        <p className="font-display mt-3 text-4xl">{title}</p>
      </div>
    </div>
  );
}
