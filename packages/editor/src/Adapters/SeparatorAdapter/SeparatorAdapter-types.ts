import type { BlockComponent } from "@rangex/core";

import type { GetSeparatorPartsResult } from "#components/Separator";
import type { GetAnchorStyleFn } from "#engine-links";
import type { BindDerivedStateParams, ReadableState } from "#utilities";

import type {
  CreateAdapterParams,
  HandleElementContext,
  MountElementFn,
  QuickActionsRegistryOptions,
} from "../_Utilities";
import type { SeparatorConfigHandle, SeparatorPublicHandle } from "./CreateSeparatorHandle";

export type OnInsertCallbackFn = () => void;

export type QuickActionsElementContext = HandleElementContext<SeparatorPublicHandle>;

export type QuickActionsAnchorName = keyof GetSeparatorPartsResult;

export type QuickActionsAnchorStyleFn = GetAnchorStyleFn<QuickActionsAnchorName>;

export type MountQuickActionsElementFn = MountElementFn<QuickActionsElementContext>;

export type QuickActionsElementOptions = QuickActionsRegistryOptions<QuickActionsAnchorName>;

export interface SeparatorConfigPortProps {
  bindCanInsert(params: BindDerivedStateParams<boolean>): () => void;

  onInsert(callback: OnInsertCallbackFn): () => void;

  createHandle(component: BlockComponent): SeparatorConfigHandle;
}

export interface SeparatorConfigPort extends SeparatorConfigPortProps {}

export interface SeparatorPublicPortProps {
  readonly canInsert: ReadableState<boolean>;

  insert(): void;

  registerQuickActionsElement(
    mount: MountQuickActionsElementFn,
    options?: QuickActionsElementOptions,
  ): void;
}

export interface SeparatorPublicPort extends SeparatorPublicPortProps {}

export interface SeparatorAdapter {
  configPort: SeparatorConfigPort;
  publicPort: SeparatorPublicPort;
}

export interface SeparatorSettings {}

export interface CreateSeparatorAdapterParams extends CreateAdapterParams<SeparatorSettings> {}

export interface CreateSeparatorAdapterResult extends SeparatorAdapter {}
