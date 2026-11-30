export function runMultiplier(distance: number) {
  return Math.round((1 + Math.max(0, distance) / 500) * 100) / 100;
}
