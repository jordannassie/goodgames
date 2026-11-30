import { getGame } from "@/config/games";

export const version = "0.3.0";

export const assets = {
  cover: "/assets/covers/rocket-cover.jpg",
  still: "/assets/screenshots/rocket-still.jpg",
  model: "/assets/models/rocket/spacecraft.glb",
  environment: "/assets/environments/rocket/sky.hdr",
};

export const audio = {
  launch: "click",
  win: "win",
  lose: "lose",
} as const;

export type RocketRound = {
  stake: number;
  apex: number;
  returnedMultiplier: number | null;
};

export const config = getGame("rocket");
