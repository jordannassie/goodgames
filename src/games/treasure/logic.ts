export const TREASURE_PAYOUTS = [0.4, 1.6, 3.2];

export function shuffleTreasures(random: () => number) {
  const items = [...TREASURE_PAYOUTS];
  for (let index = items.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(random() * (index + 1));
    [items[index], items[swap]] = [items[swap], items[index]];
  }
  return items;
}
