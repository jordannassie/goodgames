import { getGame } from "@/config/games";

export const version = "0.1.0";

export const assets = {
  cover: "/assets/covers/dice-cover.jpg",
  still: "/assets/screenshots/dice-still.jpg",
};

export const audio = {
  start: "click",
  win: "win",
  lose: "lose",
} as const;

export type DiceRound = {
  stake: number;
  multiplier: number;
};

export const config = getGame("dice");
