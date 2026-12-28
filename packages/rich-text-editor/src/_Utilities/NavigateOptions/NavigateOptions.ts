interface NavigateOptionsParams {
  event: KeyboardEvent;
  popover: HTMLElement | undefined;
}

/*
 * Moves the focus between the enabled options of a popover with the up and down arrows. Backspace closes the popover,
 * like Escape does by default. Tab does nothing, so the focus stays in the popover until it's closed. Has to be called on
 * the option's keydown.
 */
export const navigateOptions = ({ event, popover }: NavigateOptionsParams) => {
  const { key, currentTarget } = event;

  if (key === "Tab") {
    event.preventDefault();
    return;
  }

  if (key !== "ArrowUp" && key !== "ArrowDown" && key !== "Backspace") {
    return;
  }

  if (!popover) {
    throw new Error("Popover can't be undefined.");
  }

  event.preventDefault();

  if (key === "Backspace") {
    // Closing returns the focus to the button, so an open sub-toolbar would handle this press too
    event.stopPropagation();

    popover.hidePopover();
    return;
  }

  const enabledOptions = [...popover.querySelectorAll<HTMLButtonElement>("button:enabled")];
  const focusedIndex = enabledOptions.findIndex((option) => option === currentTarget);

  const previousOption = enabledOptions.slice(0, focusedIndex).at(-1);
  const nextOption = enabledOptions.at(focusedIndex + 1);

  const option = {
    ArrowUp: previousOption,
    ArrowDown: nextOption,
  }[key];

  option?.focus({ focusVisible: true });
};
