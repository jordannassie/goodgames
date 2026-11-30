export const RUSH_CELLS = 16;
export const RUSH_GOLD = 6;
export const RUSH_CAVES = 2;

export type ClaimCell = "stone" | "gold" | "cave";

export function layClaim(random: () => number): ClaimCell[] {
  const cells: ClaimCell[] = Array.from({ length: RUSH_CELLS }, () => "stone");
  const order = cells.map((_, index) => index);
  for (let index = order.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(random() * (index + 1));
    [order[index], order[swap]] = [order[swap], order[index]];
  }
  for (let index = 0; index < RUSH_GOLD; index += 1) cells[order[index]] = "gold";
  for (let index = 0; index < RUSH_CAVES; index += 1) cells[order[RUSH_GOLD + index]] = "cave";
  return cells;
}

export function rushMultiplier(goldFound: number) {
  return Math.round(Math.max(0, goldFound) * 0.5 * 100) / 100;
}
