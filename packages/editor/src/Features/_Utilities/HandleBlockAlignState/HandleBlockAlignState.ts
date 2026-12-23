import { blockAlignAttr } from "#constants";
import { createEmitter } from "#utilities";

import { getBlockAlign, setBlockAlign } from "../BlockAlign";
import type { HandleBlockAlignStateParams } from "./HandleBlockAlignState-types";

/*
 * Binds a handle's alignment to its block's line: recomputed whenever the line's alignment
 * attribute changes (e.g. by undo/redo). Applies the alignment set on the handle to the line, then registers a snapshot
 * boundary. Returns a cleanup function.
 */
export const handleBlockAlignState = ({
  configPort,
  component,
  editorAPI,
}: HandleBlockAlignStateParams) => {
  const { $$parentElement: line } = component;

  if (!line) {
    throw new Error("ParentElement not supposed to be null.");
  }

  const alignChangeEmitter = createEmitter<() => void>();

  const observer = new MutationObserver(() => {
    alignChangeEmitter.emit();
  });

  observer.observe(line, {
    attributes: true,
    attributeFilter: [blockAlignAttr.name],
  });

  const alignCleanup = configPort.bindAlign({
    compute: () => {
      const align = getBlockAlign({ blockComponentLine: line });

      return align;
    },
    sources: [alignChangeEmitter],
  });

  const unsubscribeSetAlign = configPort.onSetAlign((align) => {
    const snapshotTimeline = editorAPI.getSnapshotTimeline();

    snapshotTimeline.syncCurrentSnapshotSelection();

    setBlockAlign({ blockComponentLine: line, align });

    snapshotTimeline.registerSnapshotBoundary();
  });

  return () => {
    unsubscribeSetAlign();
    alignCleanup();
    observer.disconnect();
  };
};
