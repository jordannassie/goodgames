/** Local demonstration curve. Not a certified random source. */
export const ROCKET_EDGE = 0.04;
export const ROCKET_MAX_APEX = 50;

export function flightApex(unitRandom: number) {
  const roll = Math.min(0.999999, Math.max(0, unitRandom));
  const apex = (1 - ROCKET_EDGE) / (1 - roll);
  return round2(Math.min(ROCKET_MAX_APEX, Math.max(1, apex)));
}

export function flightDurationMs(apex: number) {
  const safe = Math.max(1.01, apex);
  return Math.round(Math.min(14000, 2200 + Math.log2(safe) * 2200));
}

export function multiplierAt(elapsedMs: number, apex: number) {
  const duration = flightDurationMs(apex);
  const progress = Math.min(1, Math.max(0, elapsedMs / duration));
  const safeApex = Math.max(1.01, apex);
  const value = Math.exp(Math.log(safeApex) * progress);
  return round2(Math.min(apex, Math.max(1, value)));
}

function round2(value: number) {
  return Math.round(value * 100) / 100;
}
