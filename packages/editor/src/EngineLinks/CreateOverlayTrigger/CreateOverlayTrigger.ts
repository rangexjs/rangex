import type { EditorElement } from "@rangex/core";

import { createHoverOverlayTrigger } from "./CreateHoverOverlayTrigger";
import type {
  CreateOverlayTriggerParams,
  CreateOverlayTriggerResult,
  OverlayCallbackParams,
} from "./CreateOverlayTrigger-types";
import { createTapOverlayTrigger } from "./CreateTapOverlayTrigger";

/**
 * Shows the overlays for the element that `when` accepts while it's hovered with a mouse, or once it's tapped with touch
 * or a pen. Only one element has the overlays at a time, whichever input showed them. Returns the current element's
 * getter and a cleanup function.
 */
export const createOverlayTrigger = <T extends EditorElement>({
  editorAPI,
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

  const tapOverlayTrigger = createTapOverlayTrigger({
    editorAPI,
    when,
    overlays,
    onShow: show,
    onHide: hide,
  });

  return {
    getCurrentElement: () => currentElement,
    cleanup: () => {
      hoverOverlayTrigger.cleanup();
      tapOverlayTrigger.cleanup();
    },
  };
};
