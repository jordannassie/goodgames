import { describe, expect, it } from "vitest";
import { config, version } from "@/games/nitro/config";
import { nitroMultiplier } from "@/games/nitro/logic";

describe("nitro", () => {
  it("matches the catalog version", () => {
    expect(config?.version).toBe(version);
  });
  it("pays the center and misses the edge", () => {
    expect(nitroMultiplier(0)).toBeGreaterThan(1);
    expect(nitroMultiplier(1)).toBe(0);
  });
});
