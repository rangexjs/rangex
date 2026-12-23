import { insertTable, validateTableParams } from "#components/Table";
import { componentsName } from "#constants";

import type { HandleTableInsertionParams } from "./HandleTableInsertion-types";

/*
 * Inserts a new table at the current selection on insert requests, then places the
 * selection inside it and focuses the editor. A selection that can't take one, or a size past the
 * table's limits, is ignored.
 */
export const handleTableInsertion = ({
  configPort,
  editorAPI,
  blockComponentPlacement,
}: HandleTableInsertionParams) => {
  const snapshotTimeline = editorAPI.getSnapshotTimeline();
  const selection = editorAPI.getEditorSelection();

  const unsubscribe = configPort.onInsert(({ row, column }) => {
    const canInsert = blockComponentPlacement.canInsertBySelection({
      scope: "nearest-multi-line",
      allowedComponents: [componentsName.table],
    });

    if (!canInsert) {
      console.warn("handleTableInsertion: selection can't take a table.");
      return;
    }

    const mismatches = validateTableParams({ row, column, limits: configPort.limits });

    if (mismatches) {
      console.warn("handleTableInsertion: params are invalid.", mismatches);
      return;
    }

    snapshotTimeline.syncCurrentSnapshotSelection();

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
