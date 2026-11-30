import { getGame } from "@/config/games";

export const version = "0.1.0";

export const assets = {
  cover: "/assets/covers/nitro-cover.jpg",
  still: "/assets/screenshots/nitro-still.jpg",
};

export const audio = {
  start: "click",
  win: "win",
  lose: "lose",
} as const;

export type NitroRound = {
  stake: number;
  multiplier: number;
};

export const config = getGame("nitro");
