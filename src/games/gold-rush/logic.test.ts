import { describe, expect, it } from "vitest";
import { config, version } from "@/games/gold-rush/config";
import { RUSH_CAVES, RUSH_GOLD, layClaim, rushMultiplier } from "@/games/gold-rush/logic";

describe("gold rush", () => {
  it("matches the catalog version", () => {
    expect(config?.version).toBe(version);
  });
  it("hides the published gold and cave-ins", () => {
    const claim = layClaim(() => 0.3);
    expect(claim.filter((cell) => cell === "gold")).toHaveLength(RUSH_GOLD);
    expect(claim.filter((cell) => cell === "cave")).toHaveLength(RUSH_CAVES);
    expect(rushMultiplier(2)).toBe(1);
  });
});
