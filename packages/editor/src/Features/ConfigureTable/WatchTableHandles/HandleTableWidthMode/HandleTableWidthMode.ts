import { getComponentTable } from "../../_Utilities";
import type { HandleTableWidthModeParams } from "./HandleTableWidthMode-types";

/*
 * Binds one table's widthMode to its Table and wires widthMode changes to it, registering a snapshot boundary and
 * refocusing the editor on change. Resizing a column can change the widthMode too: every resize that does registers a
 * snapshot, so it's picked up through the snapshot index, along with undo/redo. Returns a cleanup function.
 */
export const handleTableWidthMode = ({
  configHandle,
  component,
  editorAPI,
  editorStore,
}: HandleTableWidthModeParams) => {
  const widthModeCleanup = configHandle.bindWidthMode({
    compute: () => {
      const table = getComponentTable({ component });

      return table.$$widthMode;
    },
    sources: [editorStore.snapshotIndex],
  });

  const unsubscribeSetWidthMode = configHandle.onSetWidthMode((widthMode) => {
    const table = getComponentTable({ component });

    if (table.$$widthMode === widthMode) {
      return;
    }

    const snapshotTimeline = editorAPI.getSnapshotTimeline();

    snapshotTimeline.syncCurrentSnapshotSelection();

    table.$$widthMode = widthMode;

    snapshotTimeline.registerSnapshotBoundary();

    editorAPI.focus();
  });

  return () => {
    widthModeCleanup();
    unsubscribeSetWidthMode();
  };
};
