import { describe, expect, it } from "vitest";
import { config, version } from "@/games/dice/config";
import { diceMultiplier, diceWins } from "@/games/dice/logic";

describe("dice", () => {
  it("matches the catalog version", () => {
    expect(config?.version).toBe(version);
  });
  it("resolves over and under against the line", () => {
    expect(diceWins(80, 50, "over")).toBe(true);
    expect(diceWins(20, 50, "under")).toBe(true);
    expect(diceMultiplier(50, "over")).toBeGreaterThan(1);
  });
});
