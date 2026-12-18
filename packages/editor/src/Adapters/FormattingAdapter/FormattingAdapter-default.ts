import type { FormattingState } from "./FormattingAdapter-types";

/*
 * Every formatting button disabled and unset: the state before the formatting is bound.
 */
export const disabledFormattingState: FormattingState = {
  backgroundColor: { disabled: true, values: new Set() },
  bold: { disabled: true, pressed: "false" },
  code: { disabled: true, pressed: "false" },
  color: { disabled: true, values: new Set() },
  fontFamily: { disabled: true, hasUnset: true, values: new Set() },
  fontSize: { disabled: true, hasUnset: true, values: new Set() },
  indentation: { disabled: true, hasUnset: true, values: new Set() },
  italic: { disabled: true, pressed: "false" },
  letterSpacing: { disabled: true, values: new Set() },
  lineHeight: { disabled: true, hasUnset: true, values: new Set() },
  lineLocalName: { disabled: true, values: new Set() },
  lineSpacing: { disabled: true, hasUnset: true, values: new Set() },
  subscript: { disabled: true, pressed: "false" },
  superscript: { disabled: true, pressed: "false" },
  strikethrough: { disabled: true, pressed: "false" },
  textAlign: { disabled: true, hasUnset: true, values: new Set() },
  underline: { disabled: true, pressed: "false" },
};
