import { describe, expect, it } from "vitest";
import { config, version } from "@/games/plinko/config";
import { PLINKO_BINS, plinkoBin, plinkoPath } from "@/games/plinko/logic";

describe("plinko", () => {
  it("matches the catalog version", () => {
    expect(config?.version).toBe(version);
  });
  it("counts right-hand turns into a bin", () => {
    const steps = plinkoPath(() => 0.9);
    expect(plinkoBin(steps)).toBe(steps.length);
    expect(PLINKO_BINS).toHaveLength(steps.length + 1);
  });
});
