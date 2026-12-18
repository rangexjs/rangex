import type { BindDerivedStateParams, ReadableState } from "#utilities";

import type { CreateAdapterParams } from "../_Utilities";

export type OnStepBackCallbackFn = () => void;
export type OnStepForwardCallbackFn = () => void;

export interface UndoRedoConfigPortProps {
  bindCanStepBack(params: BindDerivedStateParams<boolean>): () => void;
  bindCanStepForward(params: BindDerivedStateParams<boolean>): () => void;

  onStepBack(callback: OnStepBackCallbackFn): () => void;
  onStepForward(callback: OnStepForwardCallbackFn): () => void;
}

export interface UndoRedoConfigPort extends UndoRedoConfigPortProps {}

export interface UndoRedoPublicPortProps {
  readonly canStepBack: ReadableState<boolean>;
  readonly canStepForward: ReadableState<boolean>;

  stepBack(): void;
  stepForward(): void;
}

export interface UndoRedoPublicPort extends UndoRedoPublicPortProps {}

export interface UndoRedoAdapter {
  configPort: UndoRedoConfigPort;
  publicPort: UndoRedoPublicPort;
}

export interface UndoRedoSettings {}

export interface CreateUndoRedoAdapterParams extends CreateAdapterParams<UndoRedoSettings> {}

export interface CreateUndoRedoAdapterResult extends UndoRedoAdapter {}
