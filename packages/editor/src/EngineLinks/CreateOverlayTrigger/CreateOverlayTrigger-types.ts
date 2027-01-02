import type { EditorAPI, EditorElement } from "@rangex/core";

import type { EditorStore } from "#editor-store";

/**
 * Picks the elements that can show the overlay. Runs when the engine attaches the listeners, so it should only check
 * what can't change, like the element's role or name.
 */
export type OverlayElementPredicateFn<T extends EditorElement> = (
  element: EditorElement,
) => element is T;

export interface OverlayCallbackParams<T extends EditorElement> {
  element: T;
}

/**
 * Called when a new element takes over the overlay: the place to push its state into the overlay and show it.
 */
export type OnOverlayShowFn<T extends EditorElement> = (params: OverlayCallbackParams<T>) => void;

/**
 * Called when the overlay should hide: the place to hide it and run any cleanup.
 */
export type OnOverlayHideFn<T extends EditorElement> = (params: OverlayCallbackParams<T>) => void;

/**
 * Gives the delay before the overlay hides. Read each time a hide is scheduled.
 */
export type GetHideDelayMsFn = () => number;

/**
 * What picks the element on touch and with a pen: the tap, or the selection. With `null`, they don't show the overlays.
 */
export type OverlayTouchOption = "tap" | "selection" | null;

export interface CreateOverlayTriggerParams<T extends EditorElement> {
  editorAPI: EditorAPI;
  editorStore: EditorStore;
  touchOption: OverlayTouchOption;
  when: OverlayElementPredicateFn<T>;
  overlays: HTMLElement[];
  getHideDelayMs: GetHideDelayMsFn;
  onShow: OnOverlayShowFn<T>;
  onHide: OnOverlayHideFn<T>;
}

export interface CreateTouchOverlayTriggerParams<T extends EditorElement> {
  editorAPI: EditorAPI;
  editorStore: EditorStore;
  touchOption: OverlayTouchOption;
  when: OverlayElementPredicateFn<T>;
  overlays: HTMLElement[];
  onShow: OnOverlayShowFn<T>;
  onHide: OnOverlayHideFn<T>;
}

export type CreateTouchOverlayTriggerResult = {
  cleanup: () => void;
} | null;

export interface CreateOverlayTriggerResult<T extends EditorElement> {
  getCurrentElement: () => T | null;
  cleanup: () => void;
}
