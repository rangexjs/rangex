import { collectShadowRoots, findLineAtPoint } from "../_Utilities";
import type {
  HandleLineHoverParams,
  HandleLineHoverResult,
  IsPointInsideElementParams,
  IsPointInsideElementResult,
} from "./HandleLineHover-types";

/*
 * Whether the point's underlying node (via caretPositionFromPoint, piercing shadow roots) falls
 * inside element.
 */
const isPointInsideElement = ({
  editorAPI,
  element,
  clientX,
  clientY,
}: IsPointInsideElementParams): IsPointInsideElementResult => {
  const shadowRoots = collectShadowRoots({ editorAPI });

  const caretPosition = document.caretPositionFromPoint(clientX, clientY, {
    shadowRoots,
  });

  if (!caretPosition) {
    return false;
  }

  return element.contains(caretPosition.offsetNode);
};

/*
 * Shows the overlay for the top-level Line a mouse hovers, and hides it after the hide delay once the mouse left
 * both the Lines and the overlay, unless a popover inside the overlay is open. Returns `reset`, which cancels a pending
 * hide and forgets the mouse's position, and a cleanup function.
 */
export const handleLineHover = ({
  configPort,
  editorAPI,
  getCurrentLine,
  show,
  hide,
}: HandleLineHoverParams): HandleLineHoverResult => {
  const anchoredOverlay = configPort.element;

  let lastPointerPosition: { clientX: number; clientY: number } | null = null;
  let hideTimeoutId: ReturnType<typeof setTimeout>;

  const cancelHide = () => {
    clearTimeout(hideTimeoutId);
  };

  const reset = () => {
    cancelHide();
    lastPointerPosition = null;
  };

  const scheduleHide = () => {
    cancelHide();

    const { hideDelayMs } = configPort.getLineHandlerOptions();

    hideTimeoutId = setTimeout(() => {
      if (anchoredOverlay.querySelector(":popover-open")) {
        return;
      }

      reset();
      hide();
    }, hideDelayMs);
  };

  const updateLineAtPoint = (clientX: number, clientY: number) => {
    const line = findLineAtPoint({ editorAPI, clientX, clientY });
    const hasOpenPopover = anchoredOverlay.querySelector(":popover-open") !== null;

    if (line && getCurrentLine() !== line && !hasOpenPopover) {
      show(line);
    }

    const insideRootEditable = line !== null;
    const insideLineHandler = isPointInsideElement({
      editorAPI,
      element: anchoredOverlay,
      clientX,
      clientY,
    });

    const keepOpen = insideRootEditable || insideLineHandler || hasOpenPopover;

    if (keepOpen) {
      cancelHide();
    } else {
      scheduleHide();
    }
  };

  const abortController = new AbortController();
  const { signal } = abortController;

  const watchPopoverClose = () => {
    anchoredOverlay.addEventListener(
      "toggle",
      (event) => {
        if (!(event instanceof ToggleEvent) || event.newState !== "closed") {
          return;
        }

        if (!lastPointerPosition) {
          return;
        }

        updateLineAtPoint(lastPointerPosition.clientX, lastPointerPosition.clientY);
      },
      { capture: true, signal },
    );
  };

  watchPopoverClose();

  document.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType !== "mouse") {
        return;
      }

      const { clientX, clientY } = event;

      lastPointerPosition = { clientX, clientY };

      updateLineAtPoint(clientX, clientY);
    },
    { capture: true, signal },
  );

  const onScroll = () => {
    if (!lastPointerPosition) {
      return;
    }

    updateLineAtPoint(lastPointerPosition.clientX, lastPointerPosition.clientY);
  };

  const shadowRoots = collectShadowRoots({ editorAPI });

  const roots = [document, ...shadowRoots];

  for (const root of roots) {
    root.addEventListener("scroll", onScroll, { capture: true, signal });
  }

  return {
    reset,
    cleanup: () => {
      abortController.abort();
      cancelHide();
    },
  };
};
