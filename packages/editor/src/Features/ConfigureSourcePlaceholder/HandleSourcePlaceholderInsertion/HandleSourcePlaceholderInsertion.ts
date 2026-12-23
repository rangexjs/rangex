import { insertSourcePlaceholder } from "#components/SourcePlaceholder";
import { componentsName } from "#constants";

import type { HandleSourcePlaceholderInsertionParams } from "./HandleSourcePlaceholderInsertion-types";

/*
 * Inserts a source placeholder at the selection, placing the caret after it and registering a snapshot boundary.
 * A selection that can't take one is ignored. Returns a cleanup function.
 */
export const handleSourcePlaceholderInsertion = ({
  configPort,
  editorAPI,
  blockComponentPlacement,
}: HandleSourcePlaceholderInsertionParams) => {
  const snapshotTimeline = editorAPI.getSnapshotTimeline();
  const selection = editorAPI.getEditorSelection();

  const unsubscribeInsert = configPort.onInsert(() => {
    const canInsert = blockComponentPlacement.canInsertBySelection({
      scope: "nearest-multi-line",
      allowedComponents: [componentsName.sourcePlaceholder],
    });

    if (!canInsert) {
      console.warn("handleSourcePlaceholderInsertion: selection can't take a source placeholder.");
      return;
    }

    snapshotTimeline.syncCurrentSnapshotSelection();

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
