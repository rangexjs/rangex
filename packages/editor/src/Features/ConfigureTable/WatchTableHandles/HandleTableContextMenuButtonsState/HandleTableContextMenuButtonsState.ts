import { disabledTableContextMenuButtons } from "#adapters/Table";

import { getComponentTable, isTableActive } from "../../_Utilities";
import { getTableContextMenuButtonsState } from "./GetTableContextMenuButtonsState";
import type { HandleTableContextMenuButtonsStateParams } from "./HandleTableContextMenuButtonsState-types";

/*
 * Binds one table's context menu button states to the selection, the table selection and the editor content: every
 * button is disabled while the table doesn't hold the selection. Changes that only show in attributes (vertical
 * alignment) and undo/redo are picked up through the snapshot index. Returns a cleanup function.
 */
export const handleTableContextMenuButtonsState = ({
  configHandle,
  component,
  editorAPI,
  editorStore,
  limits,
}: HandleTableContextMenuButtonsStateParams) => {
  const buttonsCleanup = configHandle.bindContextMenuButtons({
    compute: () => {
      const table = getComponentTable({ component });

      const isActive = isTableActive({ editorAPI, table });

      if (!isActive) {
        return disabledTableContextMenuButtons;
      }

      const contextMenuButtons = getTableContextMenuButtonsState({ editorAPI, table, limits });

      return contextMenuButtons;
    },
    sources: [
      editorStore.selection,
      editorStore.tableSelection,
      editorStore.structureChange,
      editorStore.snapshotIndex,
    ],
  });

  return () => {
    buttonsCleanup();
  };
};
