import { describe, expect, it } from "vitest";
import { config, version } from "@/games/mines/config";
import { gemMultiplier, placeHazards } from "@/games/mines/logic";

describe("mines", () => {
  it("matches the catalog version", () => {
    expect(config?.version).toBe(version);
  });
  it("places the requested fractures once each", () => {
    let cursor = 0;
    const values = [0.1, 0.1, 0.4, 0.8];
    const hazards = placeHazards(3, () => values[cursor++ % values.length]);
    expect(new Set(hazards).size).toBe(3);
    expect(gemMultiplier(1, 3)).toBeGreaterThan(1);
  });
});
