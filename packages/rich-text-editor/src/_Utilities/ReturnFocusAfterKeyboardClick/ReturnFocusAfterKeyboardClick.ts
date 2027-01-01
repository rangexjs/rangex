import { getClickPointerType } from "../GetClickPointerType";

/*
 * Moves the focus back to the clicked button if it was pressed with the keyboard.
 */
export const returnFocusAfterKeyboardClick = (event: MouseEvent) => {
  const { currentTarget } = event;

  if (!(currentTarget instanceof HTMLElement)) {
    throw new Error("CurrentTarget's type is invalid.");
  }

  const isKeyboardClick = getClickPointerType(event) === "";

  if (!isKeyboardClick) {
    return;
  }

  currentTarget.focus({ focusVisible: true });
};
