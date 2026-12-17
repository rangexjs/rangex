import type { BlockComponent } from "@rangex/core";

import type { BindDerivedStateParams, ReadableState } from "#utilities";

import type {
  CreateAdapterParams,
  HandleElementContext,
  RegisterElementCallbackFn,
} from "../_Utilities";
import type { SeparatorConfigHandle, SeparatorPublicHandle } from "./CreateSeparatorHandle";

export type OnInsertCallbackFn = () => void;

export type QuickActionsElementContext = HandleElementContext<SeparatorPublicHandle>;

export type RegisterQuickActionsElementCallbackFn =
  RegisterElementCallbackFn<QuickActionsElementContext>;

export interface SeparatorConfigPortProps {
  bindCanInsert(params: BindDerivedStateParams<boolean>): () => void;

  onInsert(callback: OnInsertCallbackFn): () => void;

  createHandle(component: BlockComponent): SeparatorConfigHandle;
}

export interface SeparatorConfigPort extends SeparatorConfigPortProps {}

export interface SeparatorPublicPortProps {
  readonly canInsert: ReadableState<boolean>;

  insert(): void;

  registerQuickActionsElement(callback: RegisterQuickActionsElementCallbackFn): void;
}

export interface SeparatorPublicPort extends SeparatorPublicPortProps {}

export interface SeparatorAdapter {
  configPort: SeparatorConfigPort;
  publicPort: SeparatorPublicPort;
}

export interface SeparatorSettings {}

export interface CreateSeparatorAdapterParams extends CreateAdapterParams<SeparatorSettings> {}

export interface CreateSeparatorAdapterResult extends SeparatorAdapter {}
