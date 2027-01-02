import type { AnchorNames, AnchorPositionStyle } from "#engine-links";
import type { BindDerivedStateParams, ReadableState, Scheduler } from "#utilities";

import type { ElementRegistry } from "../../CreateElementRegistry";

export type QuickActionsRegistryAnchorStyleFn<AnchorName extends string> = (
  anchorNames: AnchorNames<AnchorName>,
) => Omit<AnchorPositionStyle, "position">;

export interface QuickActionsRegistryOptions<AnchorName extends string> {
  getAnchorStyle?: QuickActionsRegistryAnchorStyleFn<AnchorName>;
  hideDelayMs?: number;
}

export interface QuickActionsConfigPort<AnchorName extends string> {
  readonly quickActionsOpen: ReadableState<boolean>;

  bindQuickActionsOpen(params: BindDerivedStateParams<boolean>): () => void;

  createQuickActionsElement(): HTMLDivElement;
  removeQuickActionsElement(): void;
  getQuickActionsOptions(): Required<QuickActionsRegistryOptions<AnchorName>>;
}

export interface QuickActionsPublicPort {
  readonly quickActionsOpen: ReadableState<boolean>;
}

export interface QuickActionsPort<AnchorName extends string> {
  configPort: QuickActionsConfigPort<AnchorName>;
  publicPort: QuickActionsPublicPort;
}

export interface QuickActionsPortInternals {
  quickActionsElement: HTMLDivElement | null;
}

export type GetQuickActionsContextFn<Context> = () => Context;

export interface CreateQuickActionsPortParams<Context, AnchorName extends string> {
  scheduler: Scheduler;
  quickActionsRegistry: ElementRegistry<Context, QuickActionsRegistryOptions<AnchorName>>;
  defaultOptions: Required<QuickActionsRegistryOptions<AnchorName>>;
  getContext: GetQuickActionsContextFn<Context>;
}

export interface CreateQuickActionsPortResult<
  AnchorName extends string,
> extends QuickActionsPort<AnchorName> {}
