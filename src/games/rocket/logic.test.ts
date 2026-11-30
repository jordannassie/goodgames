import { describe, expect, it } from "vitest";
import { config, version, assets } from "@/games/rocket/config";
import { flightApex, multiplierAt } from "@/games/rocket/logic";

describe("rocket", () => {
  it("matches the catalog", () => {
    expect(config?.version).toBe(version);
    expect(config?.cover).toBe(assets.cover);
  });
  it("keeps the ascent inside the published bounds", () => {
    for (let index = 0; index < 20; index += 1) {
      const apex = flightApex(index / 20);
      expect(apex).toBeGreaterThanOrEqual(1);
      expect(apex).toBeLessThanOrEqual(50);
      expect(multiplierAt(0, apex)).toBeGreaterThanOrEqual(1);
      expect(multiplierAt(99999, apex)).toBeLessThanOrEqual(apex);
    }
  });
});
