import type { HandleMatchSelectionParams } from "./HandleMatchSelection-types";

/*
 * Moves the selection to the current match on request, without focusing the editor. A match in locked content is
 * ignored, since the selection can't be placed there. Returns a cleanup function.
 */
export const handleMatchSelection = ({ configPort, editorAPI }: HandleMatchSelectionParams) => {
  const findReplace = editorAPI.getFindReplace();
  const selection = editorAPI.getEditorSelection();

  const unsubscribe = configPort.onSelectCurrentMatch(() => {
    const matchedRange = findReplace.matchedRanges.at(findReplace.currentIndex);

    if (!matchedRange) {
      return;
    }

    const { range, fromText, fromOffset, toText, toOffset } = matchedRange;

    if (!range.startContainer.parentElement?.isContentEditable) {
      return;
    }

    selection.setBoundaryPoints({
      fromNode: fromText,
      fromOffset,
      toNode: toText,
      toOffset,
    });
  });

  return () => {
    unsubscribe();
  };
};
