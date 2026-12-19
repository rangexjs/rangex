import type { BlockComponent } from "@rangex/core";

import type { GetBlockQuotePartsResult } from "#components/BlockQuote";
import type { GetAnchorStyleFn } from "#engine-links";
import type { BindDerivedStateParams, ReadableState } from "#utilities";

import type {
  CreateAdapterParams,
  HandleElementContext,
  MountElementFn,
  QuickActionsRegistryOptions,
  UnwrapConfigPort,
  UnwrapPublicPort,
} from "../_Utilities";
import type { BlockQuoteConfigHandle, BlockQuotePublicHandle } from "./CreateBlockQuoteHandle";

export type OnInsertCallbackFn = () => void;
export type OnWrapCallbackFn = () => void;

export type QuickActionsElementContext = HandleElementContext<BlockQuotePublicHandle>;

export type QuickActionsAnchorName = keyof GetBlockQuotePartsResult;

export type QuickActionsAnchorStyleFn = GetAnchorStyleFn<QuickActionsAnchorName>;

export type MountQuickActionsElementFn = MountElementFn<QuickActionsElementContext>;

export type QuickActionsElementOptions = QuickActionsRegistryOptions<QuickActionsAnchorName>;

export interface BlockQuoteConfigPortProps {
  bindCanInsert(params: BindDerivedStateParams<boolean>): () => void;
  bindCanWrap(params: BindDerivedStateParams<boolean>): () => void;
  bindSelectionActive(params: BindDerivedStateParams<boolean>): () => void;

  onInsert(callback: OnInsertCallbackFn): () => void;
  onWrap(callback: OnWrapCallbackFn): () => void;

  createHandle(component: BlockComponent): BlockQuoteConfigHandle;
}

export interface BlockQuoteConfigPort extends BlockQuoteConfigPortProps, UnwrapConfigPort {}

export interface BlockQuotePublicPortProps {
  readonly canInsert: ReadableState<boolean>;
  readonly canWrap: ReadableState<boolean>;
  readonly selectionActive: ReadableState<boolean>;

  insert(): void;
  wrap(): void;

  registerQuickActionsElement(
    mount: MountQuickActionsElementFn,
    options?: QuickActionsElementOptions,
  ): void;
}

export interface BlockQuotePublicPort extends BlockQuotePublicPortProps, UnwrapPublicPort {}

export interface BlockQuoteAdapter {
  configPort: BlockQuoteConfigPort;
  publicPort: BlockQuotePublicPort;
}

export interface BlockQuoteSettings {}

export interface CreateBlockQuoteAdapterParams extends CreateAdapterParams<BlockQuoteSettings> {}

export interface CreateBlockQuoteAdapterResult extends BlockQuoteAdapter {}
