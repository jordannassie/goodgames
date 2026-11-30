export const PLINKO_ROWS = 8;
export const PLINKO_BINS = [5.6, 2.1, 1.1, 0.5, 0.3, 0.5, 1.1, 2.1, 5.6];

export function plinkoPath(random: () => number, rows = PLINKO_ROWS) {
  const steps: Array<0 | 1> = [];
  for (let row = 0; row < rows; row += 1) {
    steps.push(random() >= 0.5 ? 1 : 0);
  }
  return steps;
}

export function plinkoBin(steps: Array<0 | 1>) {
  return steps.reduce<number>((sum, step) => sum + step, 0);
}
