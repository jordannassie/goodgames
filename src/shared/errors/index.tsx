"use client";

import { Component, type ReactNode } from "react";

type Props = { children: ReactNode; onError?: (message: string) => void };
type State = { message: string | null };

export class GameErrorBoundary extends Component<Props, State> {
  state: State = { message: null };

  static getDerivedStateFromError(error: Error): State {
    return { message: error.message || "This demonstration hit an unexpected error." };
  }

  componentDidCatch(error: Error) {
    this.props.onError?.(error.message);
  }

  render() {
    if (this.state.message) {
      return (
        <div className="flex h-full items-center justify-center p-8 text-center" role="alert">
          <div className="max-w-md">
            <p className="font-display text-2xl">Demonstration paused</p>
            <p className="mt-3 text-sm leading-6 text-white/65">{this.state.message}</p>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
