import { describe, expect, it } from "vitest";
import { config, version } from "@/games/treasure/config";
import { TREASURE_PAYOUTS, shuffleTreasures } from "@/games/treasure/logic";

describe("treasure", () => {
  it("matches the catalog version", () => {
    expect(config?.version).toBe(version);
  });
  it("keeps the same three relics", () => {
    const relics = shuffleTreasures(() => 0);
    expect(relics.slice().sort()).toEqual([...TREASURE_PAYOUTS].sort());
  });
});
