import type { EditorElement } from "@rangex/core";

import { assertNever } from "#utilities";

import { createHoverOverlayTrigger } from "./CreateHoverOverlayTrigger";
import type {
  CreateOverlayTriggerParams,
  CreateOverlayTriggerResult,
  CreateTouchOverlayTriggerParams,
  CreateTouchOverlayTriggerResult,
  OverlayCallbackParams,
} from "./CreateOverlayTrigger-types";
import { createSelectionOverlayTrigger } from "./CreateSelectionOverlayTrigger";
import { createTapOverlayTrigger } from "./CreateTapOverlayTrigger";

const createTouchOverlayTrigger = <T extends EditorElement>({
  editorAPI,
  editorStore,
  touchOption,
  when,
  overlays,
  onShow,
  onHide,
}: CreateTouchOverlayTriggerParams<T>): CreateTouchOverlayTriggerResult => {
  if (touchOption === "selection") {
    const selectionOverlayTrigger = createSelectionOverlayTrigger({
      editorAPI,
      editorStore,
      when,
      onShow,
      onHide,
    });

    return selectionOverlayTrigger;
  }

  if (touchOption === "tap") {
    const tapOverlayTrigger = createTapOverlayTrigger({
      editorAPI,
      when,
      overlays,
      onShow,
      onHide,
    });

    return tapOverlayTrigger;
  }

  if (touchOption === null) {
    return null;
  }

  return assertNever(touchOption);
};

/**
 * Shows the overlays for the element that `when` accepts while it's hovered with a mouse. With touch or a pen,
 * `touchOption` decides: `"tap"` shows them for the tapped element, `"selection"` for the one around the selection, and
 * `null` never shows them. Only one element has the overlays at a time, whichever input showed them. Returns the current
 * element's getter and a cleanup function.
 */
export const createOverlayTrigger = <T extends EditorElement>({
  editorAPI,
  editorStore,
  touchOption,
  when,
  overlays,
  getHideDelayMs,
  onShow,
  onHide,
}: CreateOverlayTriggerParams<T>): CreateOverlayTriggerResult<T> => {
  let currentElement: T | null = null;

  const show = ({ element }: OverlayCallbackParams<T>) => {
    if (currentElement === element) {
      return;
    }

    currentElement = element;

    onShow({ element });
  };

  const hide = ({ element }: OverlayCallbackParams<T>) => {
    // The other input may have moved the overlays to another element since
    if (currentElement !== element) {
      return;
    }

    currentElement = null;

    onHide({ element });
  };

  const hoverOverlayTrigger = createHoverOverlayTrigger({
    editorAPI,
    when,
    overlays,
    getHideDelayMs,
    onShow: show,
    onHide: hide,
  });

  const touchOverlayTrigger = createTouchOverlayTrigger({
    editorAPI,
    editorStore,
    touchOption,
    when,
    overlays,
    onShow: show,
    onHide: hide,
  });

  return {
    getCurrentElement: () => currentElement,
    cleanup: () => {
      hoverOverlayTrigger.cleanup();
      touchOverlayTrigger?.cleanup();
    },
  };
};
