import { isEditorNode } from "@rangex/core";

import type { HandleTapFocusParams } from "./HandleTapFocus-types";

/*
 * Keeps touch and pen from focusing the editor when they press the component, as that would open the virtual keyboard.
 * Its editable content, like its caption, still gets the focus. Returns a cleanup function.
 */
export const handleTapFocus = ({ component, editorAPI }: HandleTapFocusParams) => {
  // mousedown moves the focus, but only pointerdown tells which input it came from
  let pointerType = "";

  const unsubscribePointerDown = editorAPI.registerDOMEvent({
    when: ({ element }) => element === component,
    eventListener: {
      type: "pointerdown",
      listener(event) {
        pointerType = event.pointerType;
      },
    },
  });

  const unsubscribeMouseDown = editorAPI.registerDOMEvent({
    when: ({ element }) => element === component,
    eventListener: {
      type: "mousedown",
      listener(event) {
        const { target } = event;

        const isEditable = target && isEditorNode(target) && target.$$isContentEditable;

        if (pointerType === "mouse" || isEditable) {
          return;
        }

        event.preventDefault();
      },
    },
  });

  return () => {
    unsubscribePointerDown();
    unsubscribeMouseDown();
  };
};
