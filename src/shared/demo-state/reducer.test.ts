import { describe, expect, it } from "vitest";
import { createDemoState, demoReducer, normalizeStake } from "@/shared/demo-state/reducer";

describe("virtual credit session", () => {
  it("rejects stakes the balance cannot cover", () => {
    expect(normalizeStake(100, 101)).toBeNull();
    expect(normalizeStake(100, 0)).toBeNull();
    expect(normalizeStake(100, 1.5)).toBeNull();
    expect(normalizeStake(100, 25)).toBe(25);
  });

  it("debits a stake, pays a round, and never goes negative", () => {
    const staked = demoReducer(createDemoState(), { type: "stake", amount: 100 });
    expect(staked.balance).toBe(900);
    expect(staked.busy).toBe(true);
    const lost = demoReducer(staked, { type: "payout", amount: 0 });
    expect(lost.balance).toBe(900);
    const won = demoReducer(staked, { type: "payout", amount: 250 });
    expect(won.balance).toBe(1150);
    expect(won.busy).toBe(false);
  });

  it("ignores a second stake while a round is open and resets only when idle", () => {
    const staked = demoReducer(createDemoState(), { type: "stake", amount: 50 });
    expect(demoReducer(staked, { type: "stake", amount: 50 }).balance).toBe(950);
    expect(demoReducer(staked, { type: "reset" }).balance).toBe(950);
    expect(demoReducer({ balance: 20, busy: false, rounds: 1 }, { type: "reset" }).balance).toBe(1000);
  });
});
