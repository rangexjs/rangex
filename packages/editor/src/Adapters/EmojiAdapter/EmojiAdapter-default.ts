import type { CaretMenuOptions } from "../_Utilities";
import type { ResolveShortcodeFn } from "./EmojiAdapter-types";

/*
 * Resolves no shortcode, so a typed :name: stays as text.
 */
export const defaultResolveShortcode: ResolveShortcodeFn = () => null;

export const defaultCaretMenuOptions: Required<CaretMenuOptions> = {
  gap: 8,
};
