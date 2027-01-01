interface ReturnFocusToInvokerParams {
  event: ToggleEvent;
  invoker: HTMLElement | undefined;
}

/*
 * Moves the focus from a closing popover to the button that opened it. Has to be called on the popover's beforetoggle.
 * Browsers do this by default, but Chromium doesn't in a shadow root.
 */
export const returnFocusToInvoker = ({ event, invoker }: ReturnFocusToInvokerParams) => {
  const { newState, currentTarget: popover } = event;

  if (!(popover instanceof HTMLElement)) {
    throw new Error("Popover's type is invalid.");
  }

  if (newState === "open" || !popover.matches(":focus-within")) {
    return;
  }

  if (!invoker) {
    throw new Error("Invoker can't be undefined.");
  }

  invoker.focus();
};
