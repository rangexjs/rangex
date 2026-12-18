import type { HandleUndoRedoButtonStateParams } from "./HandleUndoRedoButtonState-types";

/*
 * Binds whether the snapshot timeline can step back or forward, recomputed whenever its current index changes. Returns
 * a cleanup function.
 */
export const handleUndoRedoButtonState = ({
  configPort,
  editorAPI,
  editorStore,
}: HandleUndoRedoButtonStateParams) => {
  const snapshotTimeline = editorAPI.getSnapshotTimeline();

  const canStepBackCleanup = configPort.bindCanStepBack({
    compute: () => snapshotTimeline.canStepBack,
    sources: [editorStore.snapshotIndex],
  });

  const canStepForwardCleanup = configPort.bindCanStepForward({
    compute: () => snapshotTimeline.canStepForward,
    sources: [editorStore.snapshotIndex],
  });

  return () => {
    canStepForwardCleanup();
    canStepBackCleanup();
  };
};
