import { getComponentTable, getTableCapacity } from "../../_Utilities";
import type { HandleTableLimitReachedParams } from "./HandleTableLimitReached-types";

/*
 * Binds one table's limitReached to its Table: whether it has as many rows and columns as the limits allow. Undo/redo is
 * picked up through the snapshot index. Returns a cleanup function.
 */
export const handleTableLimitReached = ({
  configHandle,
  component,
  editorStore,
  limits,
}: HandleTableLimitReachedParams) => {
  const limitReachedCleanup = configHandle.bindLimitReached({
    compute: () => {
      const table = getComponentTable({ component });

      const { canAddRow, canAddCol } = getTableCapacity({ table, tableCell: null, limits });

      return { row: !canAddRow, col: !canAddCol };
    },
    sources: [editorStore.structureChange, editorStore.snapshotIndex],
  });

  return () => {
    limitReachedCleanup();
  };
};
