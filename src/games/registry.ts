import type { ComponentType } from "react";

export type DemoComponent = ComponentType<{
  onReady: () => void;
  reducedMotion: boolean;
}>;

export const demoLoaders: Record<string, () => Promise<{ default: DemoComponent }>> = {
  rocket: () => import("@/games/rocket/demo"),
  mines: () => import("@/games/mines/demo"),
  nitro: () => import("@/games/nitro/demo"),
  dice: () => import("@/games/dice/demo"),
  treasure: () => import("@/games/treasure/demo"),
  wheel: () => import("@/games/wheel/demo"),
  plinko: () => import("@/games/plinko/demo"),
  tower: () => import("@/games/tower/demo"),
  "jungle-run": () => import("@/games/jungle-run/demo"),
  "gold-rush": () => import("@/games/gold-rush/demo"),
};
