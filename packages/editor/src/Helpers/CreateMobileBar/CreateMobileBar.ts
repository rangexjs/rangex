import { addERClass, platform } from "#utilities";

import type {
  CloseBarParams,
  CreateMobileBarParams,
  CreateMobileBarResult,
  IsBarNeededParams,
  MobileBarInternals,
  UpdateBarParams,
} from "./CreateMobileBar-types";
import { followCaret } from "./FollowCaret";
import { watchVirtualKeyboard } from "./WatchVirtualKeyboard";

// Set on the bar
const bottomProperty = "--rx-mobile-bar-bottom";
const leftProperty = "--rx-mobile-bar-left";
const widthProperty = "--rx-mobile-bar-width";

// Set on the editor container
const spaceProperty = "--rx-mobile-bar-space";
const scrollMarginProperty = "--rx-mobile-bar-scroll-margin";

const formFieldSelector = "input, textarea, select";

const isBarOpen = (bar: HTMLElement) => {
  const isOpen = bar.matches(":popover-open");

  return isOpen;
};

/*
 * Tells if the bar is in the document, the main pointer is touch, and the focus is in the content or in the bar.
 */
const isBarNeeded = ({ editor, bar }: IsBarNeededParams) => {
  if (!bar.isConnected || !platform.pointer.isTouch()) {
    return false;
  }

  const root = bar.getRootNode();

  if (!(root instanceof ShadowRoot || root instanceof Document)) {
    throw new Error("Bar root is not a ShadowRoot nor Document.");
  }

  return editor.selection.isFocused || bar.contains(root.activeElement);
};

const closeBar = ({ editorContainer, bar }: CloseBarParams) => {
  editorContainer.style.removeProperty(spaceProperty);
  editorContainer.style.removeProperty(scrollMarginProperty);

  if (isBarOpen(bar)) {
    bar.hidePopover();
  }
};

/*
 * Opens, moves or closes the bar, and reserves space for it below the content while it's open.
 */
const updateBar = ({
  editor,
  editorContainer,
  bar,
  caretFollower,
  getVisibleArea,
}: UpdateBarParams) => {
  if (!isBarNeeded({ editor, bar })) {
    closeBar({ editorContainer, bar });
    return;
  }

  const { left, bottom, width, hiddenHeight } = getVisibleArea();

  bar.style.setProperty(bottomProperty, `${bottom}px`);
  bar.style.setProperty(leftProperty, `${left}px`);
  bar.style.setProperty(widthProperty, `${width}px`);

  if (!isBarOpen(bar)) {
    bar.showPopover();
  }

  const barHeight = bar.offsetHeight;

  if (caretFollower) {
    editorContainer.style.setProperty(spaceProperty, `${hiddenHeight + barHeight}px`);
    caretFollower.sync();
    return;
  }

  editorContainer.style.setProperty(spaceProperty, `${barHeight}px`);
  editorContainer.style.setProperty(scrollMarginProperty, `${barHeight}px`);
};

/**
 * Creates an empty bar in the editor container. On touch devices, it's shown while the focus is in the content or in the
 * bar: right above the virtual keyboard, or at the bottom of the screen if there's none. Keeps the caret above the bar.
 * It's removed when the editor is destroyed.
 */
export const createMobileBar = ({
  editor,
  editorContainer,
}: CreateMobileBarParams): CreateMobileBarResult => {
  const bar = document.createElement("div");
  bar.popover = "manual";
  addERClass(bar, "mobile-bar");
  editorContainer.append(bar);

  const abortController = new AbortController();
  const { signal } = abortController;

  const internals: MobileBarInternals = { isScrollPending: false };

  const caretFollower =
    platform.os() === "ios" ? followCaret({ editor, content: editorContainer, bar }) : null;

  const scrollToSelection = () => editor.selection.scrollIntoView({ block: "nearest" });

  const { getVisibleArea, cleanup: keyboardCleanup } = watchVirtualKeyboard({
    onUpdate: () => update(),
    onKeyboardOpen: () => {
      if (!isBarOpen(bar)) {
        return;
      }

      if (caretFollower) {
        caretFollower.start();
        return;
      }

      scrollToSelection();
    },
  });

  const update = () => updateBar({ editor, editorContainer, bar, caretFollower, getVisibleArea });

  // While the focus moves between two elements, neither of them has it
  const updateAfterFocusMove = () => {
    requestAnimationFrame(() => {
      if (!signal.aborted) {
        update();
      }
    });
  };

  const unsubscribeFocusIn = editor.selection.onFocusIn(() => {
    internals.isScrollPending = !caretFollower;

    update();
  });

  // The selection is only up to date at its first change after the focus
  const unsubscribeSelectionChange = editor.selection.onChange(() => {
    if (!internals.isScrollPending) {
      return;
    }

    internals.isScrollPending = false;

    if (isBarOpen(bar)) {
      scrollToSelection();
    }
  });

  const unsubscribeFocusOut = editor.selection.onFocusOut(() => updateAfterFocusMove());

  bar.addEventListener("focusout", () => updateAfterFocusMove(), { signal });

  // Keeps the focus where it is when the bar is tapped, unless a form field is
  bar.addEventListener(
    "mousedown",
    (event) => {
      const { target } = event;

      if (target instanceof Element && target.closest(formFieldSelector)) {
        return;
      }

      event.preventDefault();
    },
    { signal },
  );

  const unsubscribePointerChange = platform.pointer.onChange(() => update());

  const resizeObserver = new ResizeObserver(() => update());
  resizeObserver.observe(bar);

  update();

  editor.onDestroy(() => {
    abortController.abort();
    resizeObserver.disconnect();
    unsubscribeFocusIn();
    unsubscribeFocusOut();
    unsubscribeSelectionChange();
    unsubscribePointerChange();
    keyboardCleanup();
    caretFollower?.cleanup();
    closeBar({ editorContainer, bar });
    bar.remove();
  });

  return { element: bar };
};
