import type { BlockComponent } from "@rangex/core";

import type { BindDerivedStateParams, ReadableState, Scheduler } from "#utilities";

import type { ElementRegistry, RemoveConfigPort, RemovePublicPort } from "../../_Utilities";
import type {
  SlottedElementContext,
  SourcePlacementParams,
} from "../SourcePlaceholderAdapter-types";

export type OnInsertSourceCallbackFn = (params: SourcePlacementParams) => void;
export type OnFileDropCallbackFn = (file: File) => void;

export interface SourcePlaceholderConfigHandleProps {
  readonly component: BlockComponent;

  bindDragActive(params: BindDerivedStateParams<boolean>): () => void;

  onInsertSource(callback: OnInsertSourceCallbackFn): () => void;

  notifyFileDrop(file: File): void;

  createSlottedElement(): HTMLDivElement;
  removeSlottedElement(): void;
}

export interface SourcePlaceholderConfigHandle
  extends SourcePlaceholderConfigHandleProps, RemoveConfigPort {}

export interface SourcePlaceholderPublicHandleProps {
  readonly dragActive: ReadableState<boolean>;

  onFileDrop(callback: OnFileDropCallbackFn): () => void;

  insertSource(...params: SourcePlacementParams): void;
}

export interface SourcePlaceholderPublicHandle
  extends SourcePlaceholderPublicHandleProps, RemovePublicPort {}

export interface SourcePlaceholderHandleInternals {
  slottedElement: HTMLDivElement | null;
}

export interface CreateSourcePlaceholderHandleParams {
  component: BlockComponent;
  scheduler: Scheduler;
  slottedElementRegistry: ElementRegistry<SlottedElementContext, never>;
}

export interface CreateSourcePlaceholderHandleResult extends SourcePlaceholderConfigHandle {}
