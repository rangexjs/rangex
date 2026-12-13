import { insertSourcePlaceholder } from "#components/SourcePlaceholder";

import type { HandleSourcePlaceholderInsertionParams } from "./HandleSourcePlaceholderInsertion-types";

/*
 * Inserts a source placeholder at the selection, placing the caret after it and registering a snapshot boundary.
 * Returns a cleanup function.
 */
export const handleSourcePlaceholderInsertion = ({
  configPort,
  editorAPI,
  blockComponentPlacement,
}: HandleSourcePlaceholderInsertionParams) => {
  const snapshotTimeline = editorAPI.getSnapshotTimeline();
  const selection = editorAPI.getEditorSelection();

  const unsubscribeInsert = configPort.onInsert(() => {
    const { line: sourcePlaceholderLine } = insertSourcePlaceholder({ blockComponentPlacement });

    snapshotTimeline.registerSnapshotBoundary();

    selection.setBoundaryPoints({
      fromNode: sourcePlaceholderLine,
      fromOffset: sourcePlaceholderLine.$$childNodes.length,
      toNode: sourcePlaceholderLine,
      toOffset: sourcePlaceholderLine.$$childNodes.length,
    });

    editorAPI.focus();
  });

  return () => {
    unsubscribeInsert();
  };
};
