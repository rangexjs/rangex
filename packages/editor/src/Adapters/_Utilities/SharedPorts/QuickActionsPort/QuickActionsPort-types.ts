import type { BindDerivedStateParams, ReadableState, Scheduler } from "#utilities";

import type { ElementRegistry } from "../../CreateElementRegistry";

export interface QuickActionsConfigPort {
  bindQuickActionsOpen(params: BindDerivedStateParams<boolean>): () => void;

  createQuickActionsElement(): HTMLDivElement;
  removeQuickActionsElement(): void;
}

export interface QuickActionsPublicPort {
  readonly quickActionsOpen: ReadableState<boolean>;
}

export interface QuickActionsPort {
  configPort: QuickActionsConfigPort;
  publicPort: QuickActionsPublicPort;
}

export interface QuickActionsPortInternals {
  quickActionsElement: HTMLDivElement | null;
}

export type GetQuickActionsContextFn<Context> = () => Context;

export interface CreateQuickActionsPortParams<Context> {
  scheduler: Scheduler;
  quickActionsRegistry: ElementRegistry<Context>;
  getContext: GetQuickActionsContextFn<Context>;
}

export interface CreateQuickActionsPortResult extends QuickActionsPort {}
