import type { LinkDisplayText } from "@rangex/editor/link";

import { assertNever } from "#utilities";

import type { GetDisplayTextFieldResult } from "./GetDisplayTextField-types";

/*
 * Maps the selection's link display text to the display text field: empty for an insert, the
 * selected text for a single wrap, disabled when the selection wraps into several links.
 */
export const getDisplayTextField = (displayText: LinkDisplayText): GetDisplayTextFieldResult => {
  if (!displayText) {
    console.warn("getDisplayTextField: selection can't take a link.");
    return { value: "", disabled: false, placeholder: "Example" };
  }

  if (displayText.type === "insert") {
    return { value: "", disabled: false, placeholder: "Example" };
  }

  if (displayText.type === "single-wrap") {
    return {
      value: displayText.value,
      disabled: false,
      placeholder: "Example",
    };
  }

  if (displayText.type === "multiple-wrap") {
    return { value: "", disabled: true, placeholder: "Selected text" };
  }

  return assertNever(displayText);
};
