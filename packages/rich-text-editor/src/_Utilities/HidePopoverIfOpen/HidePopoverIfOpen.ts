import { finishTransitions } from "../FinishTransitions";

interface HidePopoverIfOpenOptions {
  instant?: boolean;
}

/**
 * Hides the popover if it is open. The exit transition plays unless `instant` is set.
 */
export const hidePopoverIfOpen = (popover: HTMLElement, options: HidePopoverIfOpenOptions = {}) => {
  if (!popover.matches(":popover-open")) {
    return;
  }

  if (options.instant) {
    popover.hidePopover();

    finishTransitions(popover);

    return;
  }

  popover.hidePopover();
};
