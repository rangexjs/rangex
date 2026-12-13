import { insertBlockQuote, wrapBlockQuote } from "#components/BlockQuote";

import type { HandleBlockQuotePlacementParams } from "./HandleBlockQuotePlacement-types";

/*
 * Listens for insert and wrap requests and creates a block quote at the current selection,
 * placing the caret inside it. Returns a cleanup function that unsubscribes both listeners.
 */
export const handleBlockQuotePlacement = ({
  configPort,
  editorAPI,
  blockComponentPlacement,
}: HandleBlockQuotePlacementParams) => {
  const snapshotTimeline = editorAPI.getSnapshotTimeline();
  const selection = editorAPI.getEditorSelection();

  const unsubscribeInsert = configPort.onInsert(() => {
    const { nestedEditable } = insertBlockQuote({ blockComponentPlacement });

    snapshotTimeline.registerSnapshotBoundary();

    selection.setBoundaryPoints({
      fromNode: nestedEditable,
      fromOffset: nestedEditable.$$childNodes.length,
      toNode: nestedEditable,
      toOffset: nestedEditable.$$childNodes.length,
    });

    editorAPI.focus();
  });

  const unsubscribeWrap = configPort.onWrap(() => {
    const { fromText, fromOffset, toText, toOffset } = selection.getBoundaryPoints();

    const { nestedEditable } = wrapBlockQuote({
      blockComponentPlacement,
      fromNode: fromText,
      fromOffset,
      toNode: toText,
      toOffset,
    });

    snapshotTimeline.registerSnapshotBoundary();

    selection.setBoundaryPoints({
      fromNode: nestedEditable,
      fromOffset: nestedEditable.$$childNodes.length,
      toNode: nestedEditable,
      toOffset: nestedEditable.$$childNodes.length,
    });

    editorAPI.focus();
  });

  return () => {
    unsubscribeInsert();
    unsubscribeWrap();
  };
};
