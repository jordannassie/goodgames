export const TOWER_FLOORS = 8;
export const TOWER_DOORS = 3;

export function hazardDoor(random: () => number, doors = TOWER_DOORS) {
  return Math.min(doors - 1, Math.floor(random() * doors));
}

export function towerMultiplier(clearedFloors: number) {
  if (clearedFloors <= 0) return 1;
  return Math.round(1.38 ** clearedFloors * 100) / 100;
}
