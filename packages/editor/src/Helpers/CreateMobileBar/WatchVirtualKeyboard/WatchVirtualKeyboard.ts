import type {
  VirtualKeyboardInternals,
  VisibleArea,
  WatchVirtualKeyboardParams,
  WatchVirtualKeyboardResult,
} from "./WatchVirtualKeyboard-types";

// The smallest decrease of the visible height that counts as an open keyboard
const minKeyboardHeight = 150;

const getVisualViewport = () => {
  const { visualViewport } = window;

  if (!visualViewport) {
    throw new Error("VisualViewport can't be null.");
  }

  return visualViewport;
};

/*
 * Returns the visible part of the page.
 */
const getVisibleArea = (): VisibleArea => {
  const { offsetLeft, offsetTop, width, height, scale } = getVisualViewport();
  const { clientHeight } = document.documentElement;

  const hiddenHeight = Math.max(0, clientHeight - height * scale);

  return { left: offsetLeft, bottom: offsetTop + height, width, hiddenHeight };
};

/*
 * Updates whether the virtual keyboard is open: it is while the visible height is much smaller than the largest one
 * seen at the current page width.
 */
const updateKeyboardState = (internals: VirtualKeyboardInternals) => {
  const { height, scale } = getVisualViewport();
  const { clientWidth, clientHeight } = document.documentElement;

  if (clientWidth !== internals.pageWidth) {
    internals.pageWidth = clientWidth;
    internals.fullHeight = 0;
  }

  const visibleHeight = height * scale;

  internals.fullHeight = Math.max(internals.fullHeight, clientHeight, visibleHeight);
  internals.isKeyboardOpen = internals.fullHeight - visibleHeight >= minKeyboardHeight;
};

/**
 * Calls `onUpdate` whenever the visible part of the page may have changed, then `onKeyboardOpen` if the virtual
 * keyboard has just opened. Returns a function that measures the visible part, and a cleanup function.
 */
export const watchVirtualKeyboard = ({
  onUpdate,
  onKeyboardOpen,
}: WatchVirtualKeyboardParams): WatchVirtualKeyboardResult => {
  const abortController = new AbortController();
  const { signal } = abortController;

  const internals: VirtualKeyboardInternals = {
    pageWidth: 0,
    fullHeight: 0,
    isKeyboardOpen: false,
  };

  updateKeyboardState(internals);

  const handleViewportChange = () => {
    const wasKeyboardOpen = internals.isKeyboardOpen;

    updateKeyboardState(internals);
    onUpdate();

    if (internals.isKeyboardOpen && !wasKeyboardOpen) {
      onKeyboardOpen();
    }
  };

  for (const target of [getVisualViewport(), window]) {
    target.addEventListener("resize", handleViewportChange, { signal });
    target.addEventListener("scroll", handleViewportChange, { signal });
  }

  const cleanup = () => {
    abortController.abort();
  };

  return { getVisibleArea, cleanup };
};
