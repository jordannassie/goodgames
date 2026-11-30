/**
 * Contract for a future persistent Node.js demonstration server.
 * Phase 1 demonstrations run entirely in the browser and do not call this service.
 * The server, when added, must keep virtual credits worthless and must not
 * accept deposits, withdrawals, or real-money settlement.
 */
export type DemoServerSession = {
  sessionId: string;
  organizationId: string | null;
  gameSlug: string;
  virtualBalance: number;
};

export type DemoServerContract = {
  openSession: (input: {
    gameSlug: string;
    organizationId?: string;
  }) => Promise<DemoServerSession>;
  closeSession: (sessionId: string) => Promise<void>;
};
