"use client";

import { createContext, useContext, useMemo, useReducer } from "react";
import { createDemoState, demoReducer } from "@/shared/demo-state/reducer";

type DemoSession = {
  balance: number;
  busy: boolean;
  rounds: number;
  stake: (amount: number) => boolean;
  payout: (amount: number) => void;
  reset: () => void;
};

const DemoSessionContext = createContext<DemoSession | null>(null);

export function DemoSessionProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(demoReducer, undefined, createDemoState);

  const api = useMemo<DemoSession>(
    () => ({
      balance: state.balance,
      busy: state.busy,
      rounds: state.rounds,
      stake(amount: number) {
        const before = state.balance;
        dispatch({ type: "stake", amount });
        return amount <= before && Number.isInteger(amount) && amount >= 1 && !state.busy;
      },
      payout(amount: number) {
        dispatch({ type: "payout", amount });
      },
      reset() {
        dispatch({ type: "reset" });
      },
    }),
    [state.balance, state.busy, state.rounds],
  );

  return <DemoSessionContext.Provider value={api}>{children}</DemoSessionContext.Provider>;
}

export function useDemoSession() {
  const session = useContext(DemoSessionContext);
  if (!session) {
    throw new Error("useDemoSession must be used inside a demonstration.");
  }
  return session;
}
