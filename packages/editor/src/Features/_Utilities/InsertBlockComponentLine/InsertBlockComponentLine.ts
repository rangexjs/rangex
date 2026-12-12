import type { InsertBlockComponentLineParams } from "./InsertBlockComponentLine-types";

/*
 * Inserts a BlockComponentLine at the selection, in place of an empty ContentLine, registers a snapshot boundary, places
 * the caret after it and focuses the editor.
 */
export const insertBlockComponentLine = ({
  editorAPI,
  blockComponentPlacement,
  blockComponentLine,
}: InsertBlockComponentLineParams) => {
  const snapshotTimeline = editorAPI.getSnapshotTimeline();
  const selection = editorAPI.getEditorSelection();

  blockComponentPlacement.insertBySelection({
    lines: [blockComponentLine],
    shouldReplaceContentLineIfEmpty: true,
  });

  snapshotTimeline.registerSnapshotBoundary();

  selection.setBoundaryPoints({
    fromNode: blockComponentLine,
    fromOffset: blockComponentLine.$$childNodes.length,
    toNode: blockComponentLine,
    toOffset: blockComponentLine.$$childNodes.length,
  });

  editorAPI.focus();
};
