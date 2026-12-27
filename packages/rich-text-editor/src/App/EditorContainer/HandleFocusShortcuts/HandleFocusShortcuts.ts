import type { HandleFocusShortcutsParams } from "./HandleFocusShortcuts-types";

const focusFirstButton = (toolbar: HTMLElement) => {
  const buttons = [...toolbar.querySelectorAll<HTMLButtonElement>("button:enabled")];

  const firstButton = buttons.find((button) =>
    button.checkVisibility({ visibilityProperty: true }),
  );

  firstButton?.focus();
};

/*
 * Moves the focus to the toolbar on Alt+F10, and from the toolbar back to the text on Escape. An open popover or modal
 * is closed by Escape first.
 */
export const handleFocusShortcuts = ({ event, toolbar, editor }: HandleFocusShortcutsParams) => {
  const { key, altKey, target } = event;

  if (key === "F10" && altKey) {
    event.preventDefault();

    focusFirstButton(toolbar);

    return;
  }

  if (key !== "Escape") {
    return;
  }

  if (!(target instanceof Element) || !toolbar.contains(target)) {
    return;
  }

  const isInsidePopover = target.closest("[popover], dialog") !== null;
  const isPopoverOpen = toolbar.querySelector("[popover=auto]:popover-open") !== null;

  if (isInsidePopover || isPopoverOpen) {
    return;
  }

  editor.selection.focus({});
};
