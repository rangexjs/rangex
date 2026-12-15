import type { BindDerivedStateParams, ReadableState, Scheduler } from "#utilities";

import type { FloatingElementRegistry } from "../../CreateFloatingElementRegistry";

export interface QuickActionsConfigPortNext {
  bindIsQuickActionsOpen(params: BindDerivedStateParams<boolean>): () => void;

  createQuickActionsElement(): HTMLDivElement;
  removeQuickActionsElement(): void;
}

export interface QuickActionsPublicPortNext {
  readonly isQuickActionsOpen: ReadableState<boolean>;
}

export interface QuickActionsPortNext {
  configPort: QuickActionsConfigPortNext;
  publicPort: QuickActionsPublicPortNext;
}

export interface QuickActionsPortNextInternals {
  quickActionsElement: HTMLDivElement | null;
}

export type GetQuickActionsContextFn<Context> = () => Context;

export interface CreateQuickActionsPortNextParams<Context> {
  scheduler: Scheduler;
  quickActionsRegistry: FloatingElementRegistry<Context>;
  getContext: GetQuickActionsContextFn<Context>;
}

export interface CreateQuickActionsPortNextResult extends QuickActionsPortNext {}
