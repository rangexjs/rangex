import type { EditorAPI } from "@rangex/core";

export type FocusPosition = "current" | "start" | "end" | "all";

export interface FocusParams {
  position?: FocusPosition;
}

export interface ScrollIntoViewParams extends ScrollIntoViewOptions {}

export type OnFocusInCallbackFn = () => void;

export type OnFocusOutCallbackFn = () => void;

export type OnSelectionChangeCallbackFn = () => void;

export interface SelectionNamespace {
  readonly isFocused: boolean;
  focus(params: FocusParams): void;
  blur(): void;
  getText(): string;
  getCaretRect(): DOMRect | null;
  scrollIntoView(params: ScrollIntoViewParams): void;
  onFocusIn(callback: OnFocusInCallbackFn): () => void;
  onFocusOut(callback: OnFocusOutCallbackFn): () => void;
  onChange(callback: OnSelectionChangeCallbackFn): () => void;
}

export interface CreateSelectionNamespaceParams {
  editorAPI: EditorAPI;
}
