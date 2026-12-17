import { tableStructureChangeEventType } from "@rangex/core";

import type { HandleTableContextMenuTriggersParams } from "./HandleTableContextMenuTriggers-types";

/*
 * Keeps the context menus anchored to the TableCell of the selection as the selection, the table selection or a table's
 * shape changes: only the table holding the selection shows its context menu. Returns a cleanup function.
 */
export const handleTableContextMenuTriggers = ({
  editorAPI,
  editorStore,
  tableHandles,
}: HandleTableContextMenuTriggersParams) => {
  const unsubscribeSelection = editorStore.selection.subscribe(() => {
    tableHandles.syncContextMenus();
  });

  const unsubscribeTableSelection = editorStore.tableSelection.subscribe(() => {
    tableHandles.syncContextMenus();
  });

  const unsubscribeTableStructure = editorAPI.subscribeEditorEvent({
    type: tableStructureChangeEventType,
    callback: () => {
      tableHandles.syncContextMenus();
    },
  });

  return () => {
    unsubscribeSelection();
    unsubscribeTableSelection();
    unsubscribeTableStructure();
  };
};
