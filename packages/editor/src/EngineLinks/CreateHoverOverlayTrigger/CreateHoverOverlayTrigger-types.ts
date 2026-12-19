import type { EditorAPI, EditorElement } from "@rangex/core";

/**
 * Picks the elements whose hover shows the overlay. Runs when the engine attaches the listeners, so it should only check
 * what can't change, like the element's role or name.
 */
export type OverlayElementPredicateFn<T extends EditorElement> = (
  element: EditorElement,
) => element is T;

export interface HoverOverlayCallbackParams<T extends EditorElement> {
  element: T;
}

/**
 * Called when a new element takes over the overlay: the place to push its state into the overlay and show it.
 */
export type OnOverlayShowFn<T extends EditorElement> = (
  params: HoverOverlayCallbackParams<T>,
) => void;

/**
 * Called when the overlay should hide: the place to hide it and run any cleanup.
 */
export type OnOverlayCloseFn<T extends EditorElement> = (
  params: HoverOverlayCallbackParams<T>,
) => void;

/**
 * Gives the delay before the overlay hides. Read each time a hide is scheduled.
 */
export type GetHideDelayMsFn = () => number;

export interface CreateHoverOverlayTriggerParams<T extends EditorElement> {
  editorAPI: EditorAPI;
  when: OverlayElementPredicateFn<T>;
  overlays?: HTMLElement[];
  getHideDelayMs?: GetHideDelayMsFn;
  onShow: OnOverlayShowFn<T>;
  onClose: OnOverlayCloseFn<T>;
}

export interface CreateHoverOverlayTriggerResult<T extends EditorElement> {
  getCurrentElement: () => T | null;
  addOverlays: (...elements: HTMLElement[]) => void;
  removeOverlays: (...elements: HTMLElement[]) => void;
  cleanup: () => void;
}
