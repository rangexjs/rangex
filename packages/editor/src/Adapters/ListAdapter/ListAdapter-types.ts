import type { BlockComponent, ListLocalName } from "@rangex/core";

import type { GetListPartsResult } from "#components/List";
import type { GetAnchorStyleFn } from "#engine-links";
import type { BindDerivedStateParams, ReadableState, WritableState } from "#utilities";

import type {
  CreateAdapterParams,
  HandleElementContext,
  MountElementFn,
  QuickActionsRegistryOptions,
  UnwrapConfigPort,
  UnwrapPublicPort,
} from "../_Utilities";
import type { ListConfigHandle, ListPublicHandle } from "./CreateListHandle";

export interface ListPlacementOption {
  localName: ListLocalName;
}

export interface OnInsertCallbackParams extends ListPlacementOption {}

export type OnInsertCallbackFn = (params: OnInsertCallbackParams) => void;

export interface OnWrapCallbackParams extends ListPlacementOption {}

export type OnWrapCallbackFn = (params: OnWrapCallbackParams) => void;

export type OnSetLocalNameCallbackFn = (localName: ListLocalName) => void;

export type QuickActionsElementContext = HandleElementContext<ListPublicHandle>;

export type QuickActionsAnchorName = keyof GetListPartsResult;

export type QuickActionsAnchorStyleFn = GetAnchorStyleFn<QuickActionsAnchorName>;

export type MountQuickActionsElementFn = MountElementFn<QuickActionsElementContext>;

export type QuickActionsElementOptions = QuickActionsRegistryOptions<QuickActionsAnchorName>;

export interface ListConfigPortProps {
  bindCanInsert(params: BindDerivedStateParams<boolean>): () => void;
  bindCanWrap(params: BindDerivedStateParams<boolean>): () => void;
  bindSelectionActive(params: BindDerivedStateParams<boolean>): () => void;
  bindLocalName(params: BindDerivedStateParams<ListLocalName | null>): () => void;

  onInsert(callback: OnInsertCallbackFn): () => void;
  onWrap(callback: OnWrapCallbackFn): () => void;
  onSetLocalName(callback: OnSetLocalNameCallbackFn): () => void;

  createHandle(component: BlockComponent): ListConfigHandle;
}

export interface ListConfigPort extends ListConfigPortProps, UnwrapConfigPort {}

export interface InsertParams extends ListPlacementOption {}

export interface WrapParams extends ListPlacementOption {}

export interface ListPublicPortProps {
  readonly canInsert: ReadableState<boolean>;
  readonly canWrap: ReadableState<boolean>;
  readonly selectionActive: ReadableState<boolean>;
  readonly localName: WritableState<ListLocalName | null>;

  insert(params: InsertParams): void;
  wrap(params: WrapParams): void;

  registerQuickActionsElement(
    mount: MountQuickActionsElementFn,
    options?: QuickActionsElementOptions,
  ): void;
}

export interface ListPublicPort extends ListPublicPortProps, UnwrapPublicPort {}

export interface ListAdapter {
  configPort: ListConfigPort;
  publicPort: ListPublicPort;
}

export interface ListSettings {}

export interface CreateListAdapterParams extends CreateAdapterParams<ListSettings> {}

export interface CreateListAdapterResult extends ListAdapter {}
