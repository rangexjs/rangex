import type { BindDerivedStateParams, ReadableState, Scheduler } from "#utilities";

import type { ElementRegistry } from "../../CreateElementRegistry";

export interface QuickActionsConfigPortNext {
  bindQuickActionsOpen(params: BindDerivedStateParams<boolean>): () => void;

  createQuickActionsElement(): HTMLDivElement;
  removeQuickActionsElement(): void;
}

export interface QuickActionsPublicPortNext {
  readonly quickActionsOpen: ReadableState<boolean>;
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
  quickActionsRegistry: ElementRegistry<Context>;
  getContext: GetQuickActionsContextFn<Context>;
}

export interface CreateQuickActionsPortNextResult extends QuickActionsPortNext {}
