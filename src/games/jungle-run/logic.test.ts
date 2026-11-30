import { describe, expect, it } from "vitest";
import { config, version } from "@/games/jungle-run/config";
import { runMultiplier } from "@/games/jungle-run/logic";

describe("jungle run", () => {
  it("matches the catalog version", () => {
    expect(config?.version).toBe(version);
  });
  it("grows with distance", () => {
    expect(runMultiplier(500)).toBeGreaterThan(runMultiplier(0));
  });
});
