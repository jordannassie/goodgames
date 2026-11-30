export function nitroMultiplier(offset: number) {
  const accuracy = 1 - Math.min(1, Math.abs(offset));
  if (accuracy < 0.55) return 0;
  return Math.round((1 + (accuracy - 0.55) * 12) * 100) / 100;
}
