import { getClickPointerType } from "../GetClickPointerType";

/*
 * Tells whether the click was made without a pointer, e.g. with Enter, Space or a screen reader.
 */
export const isKeyboardClick = (event: MouseEvent) => {
  const pointerType = getClickPointerType(event);

  return pointerType === "";
};
