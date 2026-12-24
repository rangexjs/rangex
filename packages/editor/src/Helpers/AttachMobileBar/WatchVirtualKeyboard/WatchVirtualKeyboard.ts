import type {
  GetVisibleAreaParams,
  VirtualKeyboardInternals,
  WatchVirtualKeyboardParams,
  WatchVirtualKeyboardResult,
} from "./WatchVirtualKeyboard-types";

// The smallest decrease of the visible height that counts as an open keyboard
const minKeyboardHeight = 150;

/*
 * Returns the area above the virtual keyboard, or null while it's closed.
 */
const getVisibleArea = ({ visualViewport, internals }: GetVisibleAreaParams) => {
  const { offsetLeft, offsetTop, width, height, scale } = visualViewport;
  const { clientWidth, clientHeight } = document.documentElement;

  if (clientWidth !== internals.pageWidth) {
    internals.pageWidth = clientWidth;
    internals.fullHeight = 0;
  }

  const unscaledHeight = height * scale;

  internals.fullHeight = Math.max(internals.fullHeight, clientHeight, unscaledHeight);

  if (internals.fullHeight - unscaledHeight < minKeyboardHeight) {
    return null;
  }

  const hiddenHeight = Math.max(0, clientHeight - unscaledHeight);

  return { left: offsetLeft, bottom: offsetTop + height, width, hiddenHeight };
};

/**
 * Calls `onUpdate` with the area above the virtual keyboard whenever it may have changed, or with null while the
 * keyboard is closed. Only works on touch devices. Returns the current area and a cleanup function.
 */
export const watchVirtualKeyboard = ({
  onUpdate,
}: WatchVirtualKeyboardParams): WatchVirtualKeyboardResult => {
  const { visualViewport } = window;
  const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;

  const abortController = new AbortController();
  const { signal } = abortController;

  const cleanup = () => {
    abortController.abort();
  };

  if (!visualViewport || !isTouchDevice) {
    return { initialVisibleArea: null, cleanup };
  }

  const internals: VirtualKeyboardInternals = { pageWidth: 0, fullHeight: 0 };

  const initialVisibleArea = getVisibleArea({ visualViewport, internals });

  const update = () => onUpdate(getVisibleArea({ visualViewport, internals }));

  for (const target of [visualViewport, window]) {
    target.addEventListener("resize", update, { signal });
    target.addEventListener("scroll", update, { signal });
  }

  return { initialVisibleArea, cleanup };
};
