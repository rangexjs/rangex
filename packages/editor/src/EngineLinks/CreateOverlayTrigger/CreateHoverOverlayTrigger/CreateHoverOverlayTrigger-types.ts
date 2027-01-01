import type { EditorAPI, EditorElement } from "@rangex/core";

import type {
  GetHideDelayMsFn,
  OnOverlayHideFn,
  OnOverlayShowFn,
  OverlayElementPredicateFn,
} from "../CreateOverlayTrigger-types";

export interface CreateHoverOverlayTriggerParams<T extends EditorElement> {
  editorAPI: EditorAPI;
  when: OverlayElementPredicateFn<T>;
  overlays?: HTMLElement[];
  getHideDelayMs: GetHideDelayMsFn;
  onShow: OnOverlayShowFn<T>;
  onHide: OnOverlayHideFn<T>;
}

export interface CreateHoverOverlayTriggerResult<T extends EditorElement> {
  getCurrentElement: () => T | null;
  addOverlays: (...elements: HTMLElement[]) => void;
  removeOverlays: (...elements: HTMLElement[]) => void;
  cleanup: () => void;
}
