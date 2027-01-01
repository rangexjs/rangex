import type { EditorAPI, EditorElement, EditorSelection } from "@rangex/core";

import type { EditorStore } from "#editor-store";

import type {
  OnOverlayHideFn,
  OnOverlayShowFn,
  OverlayElementPredicateFn,
} from "../CreateOverlayTrigger-types";

export interface GetSelectionElementParams<T extends EditorElement> {
  selection: EditorSelection;
  when: OverlayElementPredicateFn<T>;
}

export type GetSelectionElementResult<T extends EditorElement> = T | null;

export interface CreateSelectionOverlayTriggerParams<T extends EditorElement> {
  editorAPI: EditorAPI;
  editorStore: EditorStore;
  when: OverlayElementPredicateFn<T>;
  onShow: OnOverlayShowFn<T>;
  onHide: OnOverlayHideFn<T>;
}

export interface CreateSelectionOverlayTriggerResult {
  cleanup: () => void;
}
