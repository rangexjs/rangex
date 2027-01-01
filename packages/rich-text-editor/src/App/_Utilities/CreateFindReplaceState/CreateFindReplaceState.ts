import { createSignal, createUniqueId } from "solid-js";

import type { FindReplaceState } from "#context";

export const createFindReplaceState = () => {
  const dialogId = createUniqueId();

  const [isOpen, setIsOpen] = createSignal(false);

  let currentToolbarButton: HTMLElement | undefined;

  const findReplaceState: FindReplaceState = {
    dialogId,

    isOpen,

    setIsOpen(isOpen) {
      setIsOpen(isOpen);
    },

    toolbarButton() {
      return currentToolbarButton;
    },

    setToolbarButton(toolbarButton) {
      currentToolbarButton = toolbarButton;
    },
  };

  return findReplaceState;
};
