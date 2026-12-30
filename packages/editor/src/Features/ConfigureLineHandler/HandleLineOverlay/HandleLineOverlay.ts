import type { Line } from "@rangex/core";

import { createAnchoredOverlayController, observeEditorNodeAttachment } from "#engine-links";

import { handleLineHover } from "./HandleLineHover";
import type { HandleLineOverlayParams, HandleLineOverlayResult } from "./HandleLineOverlay-types";
import { handleLineTap } from "./HandleLineTap";

/*
 * Keeps the line-handler overlay shown and anchored to the current top-level Line — only RootEditable's direct children
 * qualify, so a Line nested inside a BlockComponent never gets one. Hides it once its Line is no longer one of them.
 * Returns the current Line's getter and a cleanup function.
 */
export const handleLineOverlay = ({
  configPort,
  editorAPI,
  onLineChange,
}: HandleLineOverlayParams): HandleLineOverlayResult => {
  const anchoredOverlay = configPort.element;

  const overlayController = createAnchoredOverlayController({
    element: anchoredOverlay,
    options: { lightDismiss: false, closeOnEscape: false },
  });

  let currentLine: Line | null = null;

  const hideNestedPopovers = () => {
    const openPopovers = anchoredOverlay.querySelectorAll<HTMLElement>(":popover-open");

    for (const openPopover of openPopovers) {
      openPopover.hidePopover();
    }
  };

  const show = (line: Line) => {
    currentLine = line;
    onLineChange(line);

    hideNestedPopovers();

    const { rootEditable } = editorAPI;
    const { getAnchorStyle } = configPort.getLineHandlerOptions();

    overlayController.show({ line, rootEditable }, (anchorNames) => {
      const style = getAnchorStyle(anchorNames);

      return { ...style, position: "absolute" };
    });
  };

  const hide = () => {
    currentLine = null;
    onLineChange(null);
    overlayController.hide({});
  };

  const lineHover = handleLineHover({
    configPort,
    editorAPI,
    getCurrentLine: () => currentLine,
    show,
    hide,
  });

  // A tap takes over from the mouse, so the hover must not go back to the last mouse position on a scroll
  const lineTapCleanup = handleLineTap({
    configPort,
    editorAPI,
    getCurrentLine: () => currentLine,
    show: (line) => {
      lineHover.reset();
      show(line);
    },
    hide: () => {
      lineHover.reset();
      hide();
    },
  });

  // The overlay belongs to a top-level Line, so close it (and its nested popovers) once its Line is removed or moved
  // out of RootEditable's direct children (e.g. wrapped into a BlockComponent).
  const unobserveLineRemoval = observeEditorNodeAttachment({
    editorAPI,
    onMutation: () => {
      if (!currentLine) {
        return;
      }

      const isTopLevelLine = editorAPI.rootEditable.$$childNodes.includes(currentLine);

      if (isTopLevelLine) {
        return;
      }

      lineHover.reset();
      hideNestedPopovers();
      hide();
    },
  });

  return {
    getCurrentLine: () => currentLine,
    cleanup: () => {
      lineTapCleanup();
      lineHover.cleanup();
      unobserveLineRemoval();
    },
  };
};
