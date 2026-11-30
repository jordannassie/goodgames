export const WHEEL_SEGMENTS = [
  { multiplier: 2, label: "2×", color: "#2563eb" },
  { multiplier: 1.2, label: "1.2×", color: "#eab308" },
  { multiplier: 5, label: "5×", color: "#7c3aed" },
  { multiplier: 1.5, label: "1.5×", color: "#06b6d4" },
  { multiplier: 0, label: "0×", color: "#ea580c" },
  { multiplier: 3, label: "3×", color: "#1e3a8a" },
  { multiplier: 1.1, label: "1.1×", color: "#d6d3d1" },
  { multiplier: 1.8, label: "1.8×", color: "#16a34a" },
] as const;

export function wheelIndex(unitRandom: number, count = WHEEL_SEGMENTS.length) {
  const roll = Math.min(0.999999, Math.max(0, unitRandom));
  return Math.min(count - 1, Math.floor(roll * count));
}
