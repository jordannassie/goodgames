import { describe, expect, it } from "vitest";
import { config, version } from "@/games/tower/config";
import { hazardDoor, towerMultiplier } from "@/games/tower/logic";

describe("tower", () => {
  it("matches the catalog version", () => {
    expect(config?.version).toBe(version);
  });
  it("raises the return as floors clear", () => {
    expect(hazardDoor(() => 0)).toBe(0);
    expect(towerMultiplier(2)).toBeGreaterThan(towerMultiplier(1));
  });
});
