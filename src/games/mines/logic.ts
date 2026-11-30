export const MINES_GRID = 25;

export function placeHazards(count: number, random: () => number, grid = MINES_GRID) {
  if (!Number.isInteger(count) || count < 1 || count >= grid) {
    throw new Error("Fracture count is out of range.");
  }
  const spots = new Set<number>();
  let guard = 0;
  while (spots.size < count && guard < 1000) {
    spots.add(Math.floor(random() * grid));
    guard += 1;
  }
  return [...spots];
}

export function gemMultiplier(revealed: number, hazards: number, grid = MINES_GRID) {
  if (revealed <= 0) return 1;
  const safe = grid - hazards;
  let multiplier = 1;
  for (let index = 0; index < revealed; index += 1) {
    multiplier *= (grid - index) / (safe - index);
  }
  return Math.round(multiplier * 0.97 * 100) / 100;
}
