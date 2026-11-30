export const stakePresets = [10, 25, 50, 100] as const;

export function formatCredits(value: number) {
  return new Intl.NumberFormat("en-US").format(value);
}
