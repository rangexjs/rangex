import { platform } from "#utilities";

import type {
  AttachMobileBarParams,
  CloseBarParams,
  MobileBarInternals,
  UpdateBarParams,
} from "./AttachMobileBar-types";
import { followCaret } from "./FollowCaret";
import { watchVirtualKeyboard } from "./WatchVirtualKeyboard";

const bottomSpaceProperty = "margin-block-end";

const scrollMarginProperty = "--rx-mobile-bar-scroll-margin";

const closeBar = ({ editorContainer, bar }: CloseBarParams) => {
  editorContainer.style.removeProperty(bottomSpaceProperty);
  editorContainer.style.removeProperty(scrollMarginProperty);

  if (bar.matches(":popover-open")) {
    bar.hidePopover();
  }
};

/*
 * Opens, moves or closes the bar, and reserves space for it below the content while it's open.
 */
const updateBar = ({ editor, editorContainer, bar, caretFollower, internals }: UpdateBarParams) => {
  const { isFocused, keyboardArea } = internals;

  if (!isFocused || !keyboardArea) {
    closeBar({ editorContainer, bar });
    return;
  }

  const { left, bottom, width, hiddenHeight } = keyboardArea;

  bar.style.top = `${bottom}px`;
  bar.style.left = `${left}px`;
  bar.style.width = `${width}px`;

  const isOpening = !bar.matches(":popover-open");

  if (isOpening) {
    bar.showPopover();
  }

  const barHeight = bar.offsetHeight;

  if (caretFollower) {
    editorContainer.style.setProperty(bottomSpaceProperty, `${hiddenHeight + barHeight}px`);

    if (isOpening) {
      caretFollower.start();
    } else {
      caretFollower.sync();
    }

    return;
  }

  editorContainer.style.setProperty(bottomSpaceProperty, `${barHeight}px`);
  editorContainer.style.setProperty(scrollMarginProperty, `${barHeight}px`);

  if (isOpening) {
    editor.selection.scrollIntoView({ block: "nearest" });
  }
};

/**
 * Shows the given element right above the virtual keyboard while the content is edited, and keeps the caret above it.
 * The element has to be in the document. Returns a function that detaches it.
 */
export const attachMobileBar = ({ editor, editorContainer, bar }: AttachMobileBarParams) => {
  bar.popover = "manual";

  Object.assign<CSSStyleDeclaration, Partial<CSSStyleDeclaration>>(bar.style, {
    position: "fixed",
    inset: "auto",
    boxSizing: "border-box",
    margin: "0px",
    translate: "0px -100%",
  });

  const abortController = new AbortController();
  const { signal } = abortController;

  const { initialVisibleArea, cleanup: keyboardCleanup } = watchVirtualKeyboard({
    onUpdate: (visibleArea) => {
      internals.keyboardArea = visibleArea;

      updateBar(updateParams);
    },
  });

  const caretFollower =
    platform.os() === "ios" ? followCaret({ editor, content: editorContainer, bar }) : null;

  const internals: MobileBarInternals = {
    isFocused: editor.selection.isFocused,
    keyboardArea: initialVisibleArea,
  };

  const updateParams: UpdateBarParams = { editor, editorContainer, bar, caretFollower, internals };

  const unsubscribeFocusIn = editor.selection.onFocusIn(() => {
    internals.isFocused = true;

    updateBar(updateParams);
  });

  const unsubscribeFocusOut = editor.selection.onFocusOut(() => {
    internals.isFocused = false;

    updateBar(updateParams);
  });

  const resizeObserver = new ResizeObserver(() => updateBar(updateParams));
  resizeObserver.observe(bar);

  bar.addEventListener("mousedown", (event) => event.preventDefault(), { signal });

  updateBar(updateParams);

  return () => {
    abortController.abort();
    resizeObserver.disconnect();
    unsubscribeFocusIn();
    unsubscribeFocusOut();
    keyboardCleanup();
    caretFollower?.cleanup();
    closeBar({ editorContainer, bar });
  };
};
