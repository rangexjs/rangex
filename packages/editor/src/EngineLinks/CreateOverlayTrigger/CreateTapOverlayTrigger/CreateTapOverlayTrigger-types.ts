import type { EditorAPI, EditorElement } from "@rangex/core";

import type {
  OnOverlayHideFn,
  OnOverlayShowFn,
  OverlayElementPredicateFn,
} from "../CreateOverlayTrigger-types";

export interface CreateTapOverlayTriggerParams<T extends EditorElement> {
  editorAPI: EditorAPI;
  when: OverlayElementPredicateFn<T>;
  overlays: HTMLElement[];
  onShow: OnOverlayShowFn<T>;
  onHide: OnOverlayHideFn<T>;
}

export interface CreateTapOverlayTriggerResult {
  cleanup: () => void;
}
