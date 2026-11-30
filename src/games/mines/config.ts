import { getGame } from "@/config/games";

export const version = "0.1.0";

export const assets = {
  cover: "/assets/covers/mines-cover.jpg",
  still: "/assets/screenshots/mines-still.jpg",
};

export const audio = {
  start: "click",
  win: "win",
  lose: "lose",
} as const;

export type MinesRound = {
  stake: number;
  multiplier: number;
};

export const config = getGame("mines");
