export function diceChance(target: number, mode: "over" | "under") {
  const clamped = Math.min(95, Math.max(5, target));
  return mode === "over" ? (100 - clamped) / 100 : clamped / 100;
}

export function diceMultiplier(target: number, mode: "over" | "under") {
  const chance = diceChance(target, mode);
  if (chance <= 0) return 0;
  return Math.round((0.97 / chance) * 100) / 100;
}

export function diceWins(roll: number, target: number, mode: "over" | "under") {
  return mode === "over" ? roll > target : roll < target;
}
