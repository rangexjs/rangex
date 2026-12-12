import { snapshotIndexChangeEventType } from "@rangex/core";

import { getTableParts } from "#components/Table";

import type { HandleTableWidthModeParams } from "./HandleTableWidthMode-types";

/*
 * Keeps the port's widthMode in sync with the current table, and wires widthMode changes to it, registering a snapshot
 * boundary on change. Resizing a column can change the widthMode too: every resize that does registers a snapshot, so
 * it's picked up through snapshot-index-change, along with undo/redo. Returns a cleanup function.
 */
export const handleTableWidthMode = ({ configPort, editorAPI }: HandleTableWidthModeParams) => {
  const syncState = () => {
    const { currentComponent } = configPort;

    if (!currentComponent) {
      return;
    }

    const { table } = getTableParts({ blockComponent: currentComponent });

    configPort.updateState({ widthMode: table.$$widthMode });
  };

  const unsubscribeCurrentComponentUpdate = configPort.onCurrentComponentUpdate(syncState);

  const unsubscribeSnapshotIndexChange = editorAPI.subscribeEditorEvent({
    type: snapshotIndexChangeEventType,
    callback: syncState,
  });

  const unsubscribeWidthModeChange = configPort.onChangeWidthMode((widthMode) => {
    const { currentComponent } = configPort;

    if (!currentComponent) {
      return;
    }

    const { table } = getTableParts({ blockComponent: currentComponent });

    if (table.$$widthMode === widthMode) {
      return;
    }

    table.$$widthMode = widthMode;

    configPort.updateState({ widthMode });

    const snapshotTimeline = editorAPI.getSnapshotTimeline();

    snapshotTimeline.registerSnapshotBoundary();
  });

  return () => {
    unsubscribeCurrentComponentUpdate();
    unsubscribeSnapshotIndexChange();
    unsubscribeWidthModeChange();
  };
};
