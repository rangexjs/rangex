import { EditorRange } from "@rangex/core";

import type { GetCaretRectParams } from "./GetCaretRect-types";

/*
 * Returns the rect of the character next to the caret, as browsers may report an empty rect for a collapsed range. It's
 * the character after the caret, or the one before it at the end of a text. Returns null if the selection isn't
 * collapsed, or the character isn't rendered.
 */
export const getCaretRect = ({ editorAPI }: GetCaretRectParams): DOMRect | null => {
  const editorSelection = editorAPI.getEditorSelection();

  const { fromText, fromOffset, toText, toOffset } = editorSelection.getBoundaryPoints();

  const editorRange = new EditorRange({ fromNode: fromText, fromOffset, toNode: toText, toOffset });

  if (!editorRange.isSinglePoint || fromText.length === 0) {
    return null;
  }

  const charOffset = Math.min(fromOffset, fromText.length - 1);

  const charRange = document.createRange();
  charRange.setStart(fromText, charOffset);
  charRange.setEnd(fromText, charOffset + 1);

  const charRect = charRange.getBoundingClientRect();

  if (charRect.height === 0) {
    return null;
  }

  return charRect;
};
