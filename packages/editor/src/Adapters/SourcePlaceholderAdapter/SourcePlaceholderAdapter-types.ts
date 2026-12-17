import type { BlockComponent } from "@rangex/core";

import type { BindDerivedStateParams, ReadableState } from "#utilities";

import type {
  CreateAdapterParams,
  HandleElementContext,
  RegisterElementCallbackFn,
  SourceType,
} from "../_Utilities";
import type {
  SourcePlaceholderConfigHandle,
  SourcePlaceholderPublicHandle,
} from "./CreateSourcePlaceholderHandle";

export type OnInsertCallbackFn = () => void;

export type SlottedElementContext = HandleElementContext<SourcePlaceholderPublicHandle>;

export type RegisterSlottedElementCallbackFn = RegisterElementCallbackFn<SlottedElementContext>;

export interface SourcePlaceholderConfigPortProps {
  bindCanInsert(params: BindDerivedStateParams<boolean>): () => void;

  onInsert(callback: OnInsertCallbackFn): () => void;

  createHandle(component: BlockComponent): SourcePlaceholderConfigHandle;
}

export interface SourcePlaceholderConfigPort extends SourcePlaceholderConfigPortProps {}

export interface SourcePlaceholderPublicPortProps {
  readonly canInsert: ReadableState<boolean>;
  readonly supportedSourceTypes: SourceType[];

  insert(): void;

  registerSlottedElement(callback: RegisterSlottedElementCallbackFn): void;
}

export interface SourcePlaceholderPublicPort extends SourcePlaceholderPublicPortProps {}

export interface SourcePlaceholderAdapter {
  configPort: SourcePlaceholderConfigPort;
  publicPort: SourcePlaceholderPublicPort;
}

export interface SourcePlaceholderSettings {}

export interface CreateSourcePlaceholderAdapterParams extends CreateAdapterParams<SourcePlaceholderSettings> {}

export interface CreateSourcePlaceholderAdapterResult extends SourcePlaceholderAdapter {}
