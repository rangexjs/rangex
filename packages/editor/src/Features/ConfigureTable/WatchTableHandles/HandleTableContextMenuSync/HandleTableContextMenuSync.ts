import { tableStructureChangeEventType } from "@rangex/core";

import { componentsName } from "#constants";
import { getClosestBlockComponent } from "#engine-links";

import { getSelectionTableCell } from "../../_Utilities";
import type {
  HandleTableContextMenuSyncParams,
  HandleTableContextMenuSyncResult,
  SyncTableContextMenusParams,
} from "./HandleTableContextMenuSync-types";

/*
 * Shows the context menu of the tracked table holding the selection, at the TableCell of the selection, and hides the
 * others.
 */
const syncTableContextMenus = ({ editorAPI, trackedTables }: SyncTableContextMenusParams) => {
  const tableCell = getSelectionTableCell({ editorAPI });

  const activeComponent = tableCell
    ? getClosestBlockComponent({ fromNode: tableCell, components: [componentsName.table] })
    : null;

  for (const [component, { contextMenuAppearance }] of trackedTables) {
    if (tableCell && component === activeComponent) {
      contextMenuAppearance.show(tableCell);
      continue;
    }

    contextMenuAppearance.hide();
  }
};

/*
 * Keeps the tracked tables' context menus in sync as the selection, the table selection or a table's shape changes:
 * only the table holding the selection shows its context menu. Returns sync, for a table attached in between, and a
 * cleanup function.
 */
export const handleTableContextMenuSync = ({
  editorAPI,
  editorStore,
  trackedTables,
}: HandleTableContextMenuSyncParams): HandleTableContextMenuSyncResult => {
  const unsubscribeSelection = editorStore.selection.subscribe(() => {
    syncTableContextMenus({ editorAPI, trackedTables });
  });

  const unsubscribeTableSelection = editorStore.tableSelection.subscribe(() => {
    syncTableContextMenus({ editorAPI, trackedTables });
  });

  const unsubscribeTableStructure = editorAPI.subscribeEditorEvent({
    type: tableStructureChangeEventType,
    callback: () => {
      syncTableContextMenus({ editorAPI, trackedTables });
    },
  });

  const contextMenuSync: HandleTableContextMenuSyncResult = {
    sync() {
      syncTableContextMenus({ editorAPI, trackedTables });
    },

    cleanup() {
      unsubscribeSelection();
      unsubscribeTableSelection();
      unsubscribeTableStructure();
    },
  };

  return contextMenuSync;
};
