import { insertSeparator } from "#components/Separator";
import { componentsName } from "#constants";

import type { HandleSeparatorPlacementParams } from "./HandleSeparatorPlacement-types";

/*
 * Listens for insert requests and inserts a separator at the current selection, moving the
 * caret past it. A selection that can't take one is ignored. Returns a cleanup function that
 * unsubscribes the listener.
 */
export const handleSeparatorPlacement = ({
  configPort,
  editorAPI,
  blockComponentPlacement,
}: HandleSeparatorPlacementParams) => {
  const snapshotTimeline = editorAPI.getSnapshotTimeline();
  const selection = editorAPI.getEditorSelection();

  const unsubscribe = configPort.onInsert(() => {
    const canInsert = blockComponentPlacement.canInsertBySelection({
      scope: "nearest-multi-line",
      allowedComponents: [componentsName.separator],
    });

    if (!canInsert) {
      console.warn("handleSeparatorPlacement: selection can't take a separator.");
      return;
    }

    snapshotTimeline.syncCurrentSnapshotSelection();

    const { line: separatorLine } = insertSeparator({ blockComponentPlacement });

    snapshotTimeline.registerSnapshotBoundary();

    selection.setBoundaryPoints({
      fromNode: separatorLine,
      fromOffset: separatorLine.$$childNodes.length,
      toNode: separatorLine,
      toOffset: separatorLine.$$childNodes.length,
    });

    editorAPI.focus();
  });

  return () => {
    unsubscribe();
  };
};
