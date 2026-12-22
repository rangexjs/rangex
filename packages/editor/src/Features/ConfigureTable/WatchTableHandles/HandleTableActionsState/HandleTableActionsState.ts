import { disabledTableActions } from "#adapters/Table";

import { getComponentTable, isTableActive } from "../../_Utilities";
import { getTableActionsState } from "./GetTableActionsState";
import type { HandleTableActionsStateParams } from "./HandleTableActionsState-types";

/*
 * Binds one table's action states to the selection, the table selection and the editor content: every action is
 * disabled while the table doesn't hold the selection. Changes that only show in attributes (vertical alignment) and
 * undo/redo are picked up through the snapshot index. Returns a cleanup function.
 */
export const handleTableActionsState = ({
  configHandle,
  component,
  editorAPI,
  editorStore,
  limits,
  headerColumnMode,
}: HandleTableActionsStateParams) => {
  const actionsCleanup = configHandle.bindActions({
    compute: () => {
      const table = getComponentTable({ component });

      const isActive = isTableActive({ editorAPI, table });

      if (!isActive) {
        return disabledTableActions;
      }

      const actions = getTableActionsState({ editorAPI, table, limits, headerColumnMode });

      return actions;
    },
    sources: [
      editorStore.selection,
      editorStore.tableSelection,
      editorStore.structureChange,
      editorStore.snapshotIndex,
    ],
  });

  return () => {
    actionsCleanup();
  };
};
