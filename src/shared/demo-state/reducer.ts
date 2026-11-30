"use client";

import { useEffect, useMemo, useState } from "react";
import { brand } from "@/config/brand";

export const MAX_VIRTUAL_BALANCE = 1_000_000;

export type DemoState = {
  balance: number;
  busy: boolean;
  rounds: number;
};

export type DemoAction =
  | { type: "stake"; amount: number }
  | { type: "payout"; amount: number }
  | { type: "busy"; value: boolean }
  | { type: "reset" };

export function normalizeStake(balance: number, amount: number) {
  if (!Number.isInteger(amount) || amount < 1) return null;
  if (amount > balance) return null;
  return amount;
}

export function demoReducer(state: DemoState, action: DemoAction): DemoState {
  switch (action.type) {
    case "stake": {
      if (state.busy) return state;
      const stake = normalizeStake(state.balance, action.amount);
      if (stake === null) return state;
      return {
        ...state,
        balance: state.balance - stake,
        busy: true,
        rounds: state.rounds + 1,
      };
    }
    case "payout": {
      if (!Number.isFinite(action.amount) || action.amount < 0) return state;
      const next = state.balance + Math.floor(action.amount);
      return {
        ...state,
        balance: Math.min(MAX_VIRTUAL_BALANCE, next),
        busy: false,
      };
    }
    case "busy":
      return { ...state, busy: action.value };
    case "reset":
      if (state.busy) return state;
      return { balance: brand.startingCredits, busy: false, rounds: 0 };
    default:
      return state;
  }
}

export function createDemoState(): DemoState {
  return { balance: brand.startingCredits, busy: false, rounds: 0 };
}

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return reduced;
}

export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);
  const memoQuery = useMemo(() => query, [query]);

  useEffect(() => {
    const media = window.matchMedia(memoQuery);
    const update = () => setMatches(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [memoQuery]);

  return matches;
}
