import { getGame } from "@/config/games";

export const version = "0.1.0";

export const assets = {
  cover: "/assets/covers/gold-rush-cover.jpg",
  still: "/assets/screenshots/gold-still.jpg",
};

export const audio = {
  start: "click",
  win: "win",
  lose: "lose",
} as const;

export type GoldRushRound = {
  stake: number;
  multiplier: number;
};

export const config = getGame("gold-rush");
