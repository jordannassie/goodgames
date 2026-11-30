import { describe, expect, it } from "vitest";
import { config, version } from "@/games/wheel/config";
import { WHEEL_SEGMENTS, wheelIndex } from "@/games/wheel/logic";

describe("wheel", () => {
  it("matches the catalog version", () => {
    expect(config?.version).toBe(version);
  });
  it("lands on a real arc", () => {
    expect(wheelIndex(0)).toBe(0);
    expect(wheelIndex(0.999)).toBe(WHEEL_SEGMENTS.length - 1);
  });
});
