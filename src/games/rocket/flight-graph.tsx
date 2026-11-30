export function FlightGraph({ samples }: { samples: number[] }) {
  const width = 640;
  const height = 150;
  const max = Math.max(2, ...samples, 1);
  const points =
    samples.length < 2
      ? `16,${height - 24} ${width - 16},${height - 24}`
      : samples
          .map((value, index) => {
            const x = 16 + (index / (samples.length - 1)) * (width - 32);
            const y = height - 22 - ((value - 1) / (max - 1)) * (height - 40);
            return `${x},${y}`;
          })
          .join(" ");

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="h-full w-full" role="img" aria-label="Flight multiplier graph">
      <line x1="16" y1={height - 22} x2={width - 12} y2={height - 22} stroke="rgba(125,211,252,0.28)" strokeWidth="2" />
      <polyline fill="none" stroke="#7dd3fc" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" points={points} />
    </svg>
  );
}

export const missionPhases = [
  { label: "Launch", min: 0 },
  { label: "Liftoff", min: 1.15 },
  { label: "Ascent", min: 1.8 },
  { label: "Atmosphere", min: 3 },
  { label: "Orbit", min: 6 },
  { label: "Deep Space", min: 12 },
] as const;

export function missionPhaseIndex(multiplier: number, flying: boolean) {
  if (!flying) return 0;
  let current = 0;
  missionPhases.forEach((phase, index) => {
    if (multiplier >= phase.min) current = index;
  });
  return current;
}
