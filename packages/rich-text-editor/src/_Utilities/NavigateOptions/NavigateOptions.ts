interface NavigateOptionsParams {
  event: KeyboardEvent;
  list: HTMLElement | undefined;
}

/*
 * Moves the focus between the enabled options of a list with the up and down arrows. Tab does nothing, so the focus
 * stays in the list until it's closed. Has to be called on the option's keydown.
 */
export const navigateOptions = ({ event, list }: NavigateOptionsParams) => {
  const { key, currentTarget } = event;

  if (key === "Tab") {
    event.preventDefault();
    return;
  }

  if (key !== "ArrowUp" && key !== "ArrowDown") {
    return;
  }

  if (!list) {
    throw new Error("List can't be undefined.");
  }

  event.preventDefault();

  const enabledOptions = [...list.querySelectorAll<HTMLButtonElement>("button:enabled")];
  const focusedIndex = enabledOptions.findIndex((option) => option === currentTarget);

  const previousOption = enabledOptions.slice(0, focusedIndex).at(-1);
  const nextOption = enabledOptions.at(focusedIndex + 1);

  const option = {
    ArrowUp: previousOption,
    ArrowDown: nextOption,
  }[key];

  option?.focus({ focusVisible: true });
};
