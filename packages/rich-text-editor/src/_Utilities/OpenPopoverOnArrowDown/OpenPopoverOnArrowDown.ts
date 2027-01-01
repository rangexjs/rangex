interface OpenPopoverOnArrowDownParams {
  event: KeyboardEvent;
  popover: HTMLElement | undefined;
}

/*
 * Opens a button's popover with the down arrow. Has to be called on the button's keydown.
 */
export const openPopoverOnArrowDown = ({ event, popover }: OpenPopoverOnArrowDownParams) => {
  const { key, currentTarget: button } = event;

  if (key !== "ArrowDown") {
    return;
  }

  if (!(button instanceof HTMLElement)) {
    throw new Error("Button's type is invalid.");
  }

  if (!popover) {
    throw new Error("Popover can't be undefined.");
  }

  event.preventDefault();

  popover.showPopover({ source: button });
};
