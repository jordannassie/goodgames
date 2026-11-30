import { getGame } from "@/config/games";

export const version = "0.1.0";

export const assets = {
  cover: "/assets/covers/jungle-run-cover.jpg",
  still: "/assets/screenshots/jungle-still.jpg",
};

export const audio = {
  start: "click",
  win: "win",
  lose: "lose",
} as const;

export type JungleRunRound = {
  stake: number;
  multiplier: number;
};

export const config = getGame("jungle-run");
