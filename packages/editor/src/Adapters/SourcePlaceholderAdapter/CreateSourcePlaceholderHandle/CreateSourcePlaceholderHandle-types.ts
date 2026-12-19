import type { BlockComponent } from "@rangex/core";

import type {
  ElementRegistry,
  RemoveConfigPort,
  RemovePublicPort,
  SourceResolveDetail,
} from "../../_Utilities";
import type { SlottedElementContext } from "../SourcePlaceholderAdapter-types";

export type OnResolveCallbackFn = (detail: SourceResolveDetail) => void;

export interface SourcePlaceholderConfigHandleProps {
  readonly component: BlockComponent;

  onResolve(callback: OnResolveCallbackFn): () => void;

  createSlottedElement(): HTMLDivElement;
  removeSlottedElement(): void;
}

export interface SourcePlaceholderConfigHandle
  extends SourcePlaceholderConfigHandleProps, RemoveConfigPort {}

export interface SourcePlaceholderPublicHandleProps {
  resolve(detail: SourceResolveDetail): void;
}

export interface SourcePlaceholderPublicHandle
  extends SourcePlaceholderPublicHandleProps, RemovePublicPort {}

export interface SourcePlaceholderHandleInternals {
  slottedElement: HTMLDivElement | null;
}

export interface CreateSourcePlaceholderHandleParams {
  component: BlockComponent;
  slottedElementRegistry: ElementRegistry<SlottedElementContext, never>;
}

export interface CreateSourcePlaceholderHandleResult extends SourcePlaceholderConfigHandle {}
