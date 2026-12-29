import type { AnchorNames, AnchorPositionStyle } from "#engine-links";
import type { BindDerivedStateParams, ReadableState, Scheduler } from "#utilities";

import type { ElementRegistry } from "../../CreateElementRegistry";

export type InlineMenuOpenTrigger = "click" | "selection-in" | "after-insertion" | "shortcut";

export type InlineMenuRegistryAnchorStyleFn<AnchorName extends string> = (
  anchorNames: AnchorNames<AnchorName>,
) => Omit<AnchorPositionStyle, "position">;

export interface InlineMenuRegistryOptions<AnchorName extends string> {
  getAnchorStyle?: InlineMenuRegistryAnchorStyleFn<AnchorName>;
  openAt?: InlineMenuOpenTrigger[];
}

export type OnInlineMenuFocusRequestCallbackFn = () => void;

export interface InlineMenuConfigPort<AnchorName extends string> {
  bindInlineMenuOpen(params: BindDerivedStateParams<boolean>): () => void;

  requestInlineMenuFocus(): void;

  createInlineMenuElement(): HTMLDivElement;
  removeInlineMenuElement(): void;
  getInlineMenuOptions(): Required<InlineMenuRegistryOptions<AnchorName>>;
}

export interface InlineMenuPublicPort {
  readonly inlineMenuOpen: ReadableState<boolean>;

  onInlineMenuFocusRequest(callback: OnInlineMenuFocusRequestCallbackFn): () => void;
}

export interface InlineMenuPort<AnchorName extends string> {
  configPort: InlineMenuConfigPort<AnchorName>;
  publicPort: InlineMenuPublicPort;
}

export interface InlineMenuPortInternals {
  inlineMenuElement: HTMLDivElement | null;
}

export type GetInlineMenuContextFn<Context> = () => Context;

export interface CreateInlineMenuPortParams<Context, AnchorName extends string> {
  scheduler: Scheduler;
  inlineMenuRegistry: ElementRegistry<Context, InlineMenuRegistryOptions<AnchorName>>;
  defaultOptions: Required<InlineMenuRegistryOptions<AnchorName>>;
  getContext: GetInlineMenuContextFn<Context>;
}

export interface CreateInlineMenuPortResult<
  AnchorName extends string,
> extends InlineMenuPort<AnchorName> {}
