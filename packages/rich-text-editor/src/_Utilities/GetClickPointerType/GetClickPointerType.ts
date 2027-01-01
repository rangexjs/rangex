import { platform } from "@rangex/editor/helpers";

/*
 * Returns the type of the pointer that made the click, or an empty string if it wasn't made by a pointer.
 */
export const getClickPointerType = (event: MouseEvent) => {
  if (!(event instanceof PointerEvent)) {
    return "mouse";
  }

  const { pointerType } = event;

  // Taps are reported as "mouse" on iOS: https://bugs.webkit.org/show_bug.cgi?id=282988
  if (pointerType === "mouse" && platform.os === "ios" && matchMedia("(pointer: coarse)").matches) {
    return "touch";
  }

  return pointerType;
};
