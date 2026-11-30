"use client";

import { Application, Graphics, Text } from "pixi.js";
import { useEffect, useRef, useState } from "react";
import { Playfield, StakePanel } from "@/shared/game-container/playfield";
import { playSound } from "@/shared/audio/engine";
import { useDemoSession } from "@/shared/demo-state/session";
import { assets } from "@/games/plinko/config";
import { PLINKO_BINS, PLINKO_ROWS, plinkoBin, plinkoPath } from "@/games/plinko/logic";

export default function PlinkoDemo({ onReady }: { onReady: () => void; reducedMotion: boolean }) {
  const session = useDemoSession();
  const hostRef = useRef<HTMLDivElement>(null);
  const appRef = useRef<Application | null>(null);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  const busyRef = useRef(false);

  useEffect(() => {
    onReady();
  }, [onReady]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let cancelled = false;
    const app = new Application();

    const boot = async () => {
      await app.init({
        resizeTo: host,
        background: "#090b12",
        antialias: true,
        autoDensity: true,
        resolution: Math.min(window.devicePixelRatio || 1, 1.5),
        preference: "webgl",
      });
      if (cancelled) {
        app.destroy();
        return;
      }
      host.appendChild(app.canvas);
      appRef.current = app;
      paint(app);
      app.renderer.on("resize", () => paint(app));
    };

    void boot();
    return () => {
      cancelled = true;
      appRef.current = null;
      app.destroy(true);
      host.replaceChildren();
    };
  }, []);

  async function drop(stake: number) {
    const app = appRef.current;
    if (!app || busyRef.current) return;
    if (!session.stake(stake)) {
      setNote("Not enough virtual credits for that stake.");
      return;
    }
    busyRef.current = true;
    setBusy(true);
    playSound("click");
    const steps = plinkoPath(Math.random);
    const bin = plinkoBin(steps);
    await animateDrop(app, steps);
    const multiplier = PLINKO_BINS[bin] ?? 0;
    const payout = Math.floor(stake * multiplier);
    session.payout(payout);
    playSound(payout > stake ? "win" : "lose");
    setNote(`The sphere settled in ${multiplier.toFixed(1)}×. ${payout} virtual credits were added.`);
    busyRef.current = false;
    setBusy(false);
    paint(app);
  }

  return (
    <Playfield
      image={assets.cover}
      showImage={false}
      visual={<div ref={hostRef} className="absolute inset-0" />}
      aside={<StakePanel accent="#34d399" busy={busy} playLabel={busy ? "Dropping" : "Drop sphere"} onPlay={(stake) => void drop(stake)} note={note} />}
    />
  );
}

function paint(app: Application) {
  app.stage.removeChildren();
  const { width, height } = app.screen;
  const board = new Graphics();
  const pegs = layout(width, height);
  pegs.flat().forEach((peg) => {
    board.circle(peg.x, peg.y, 5).fill({ color: 0xc4b5fd });
  });
  PLINKO_BINS.forEach((multiplier, index) => {
    const x = binX(width, index);
    board.roundRect(x - 22, height - 58, 44, 36, 8).fill({ color: index === 0 || index === PLINKO_BINS.length - 1 ? 0x34d399 : 0x1f2937 });
    const label = new Text({
      text: `${multiplier}×`,
      style: { fill: 0xffffff, fontSize: 12, fontFamily: "Outfit, sans-serif" },
    });
    label.anchor.set(0.5);
    label.position.set(x, height - 40);
    app.stage.addChild(label);
  });
  app.stage.addChildAt(board, 0);
}

function animateDrop(app: Application, steps: Array<0 | 1>) {
  const ball = new Graphics().circle(0, 0, 9).fill({ color: 0x6ee7b7 });
  app.stage.addChild(ball);
  const { width, height } = app.screen;
  const pegs = layout(width, height);
  let x = width / 2;
  const points = [{ x, y: 24 }, ...steps.map((step, row) => {
    x += step === 1 ? width * 0.045 : -width * 0.045;
    return { x, y: pegs[row]?.[0]?.y ?? 40 + row * 36 };
  }), { x: binX(width, plinkoBin(steps)), y: height - 78 }];

  return new Promise<void>((resolve) => {
    let started = 0;
    const duration = 1600;
    const tick = () => {
      if (!started) started = performance.now();
      const progress = Math.min(1, (performance.now() - started) / duration);
      const scaled = progress * (points.length - 1);
      const index = Math.min(points.length - 2, Math.floor(scaled));
      const local = scaled - index;
      const from = points[index];
      const to = points[index + 1];
      ball.position.set(from.x + (to.x - from.x) * local, from.y + (to.y - from.y) * local);
      if (progress >= 1) {
        app.ticker.remove(tick);
        ball.destroy();
        resolve();
        return;
      }
    };
    app.ticker.add(tick);
  });
}

function layout(width: number, height: number) {
  const rows: Array<Array<{ x: number; y: number }>> = [];
  for (let row = 0; row < PLINKO_ROWS; row += 1) {
    const count = row + 3;
    const y = height * 0.12 + ((height * 0.68) * row) / (PLINKO_ROWS - 1);
    const span = width * 0.78 * ((row + 3) / (PLINKO_ROWS + 2));
    const line = [];
    for (let column = 0; column < count; column += 1) {
      line.push({ x: width / 2 - span / 2 + (span * column) / (count - 1), y });
    }
    rows.push(line);
  }
  return rows;
}

function binX(width: number, index: number) {
  const span = width * 0.82;
  return width / 2 - span / 2 + (span * index) / (PLINKO_BINS.length - 1);
}
