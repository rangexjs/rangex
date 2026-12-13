import { insertTable, validateTablePlacement } from "#components/Table";

import type { HandleTableInsertionParams } from "./HandleTableInsertion-types";

/*
 * Inserts a new table at the current selection on insert requests, then places the
 * selection inside it and focuses the editor. A size past the table's limits is ignored.
 */
export const handleTableInsertion = ({
  configPort,
  editorAPI,
  blockComponentPlacement,
}: HandleTableInsertionParams) => {
  const snapshotTimeline = editorAPI.getSnapshotTimeline();
  const selection = editorAPI.getEditorSelection();

  const unsubscribe = configPort.onInsert(({ row, column }) => {
    const placementMismatch = validateTablePlacement({
      row,
      column,
      limits: configPort.limits,
    });

    if (placementMismatch) {
      console.warn(placementMismatch);
      return;
    }

    const { line: tableLine } = insertTable({ blockComponentPlacement, rows: row, cols: column });

    snapshotTimeline.registerSnapshotBoundary();

    selection.setBoundaryPoints({
      fromNode: tableLine,
      fromOffset: tableLine.$$childNodes.length,
      toNode: tableLine,
      toOffset: tableLine.$$childNodes.length,
    });

    editorAPI.focus();
  });

  return () => {
    unsubscribe();
  };
};
