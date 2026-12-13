import { insertSourcePlaceholder } from "#components/SourcePlaceholder";

import type { HandleSwapToSourcePlaceholderParams } from "./HandleSwapToSourcePlaceholder-types";

/*
 * Wires a swap control to the engine: when swapping is allowed, clears the current block's line, registers a snapshot
 * boundary, and inserts a SourcePlaceholder in its place.
 */
export const handleSwapToSourcePlaceholder = ({
  port,
  editorAPI,
  blockComponentPlacement,
}: HandleSwapToSourcePlaceholderParams) => {
  const unsubscribeSwap = port.onSwap(() => {
    if (!port.canSwap) {
      return;
    }

    const { currentComponent } = port;

    if (!currentComponent) {
      return;
    }

    const { $$parentElement } = currentComponent;

    if (!$$parentElement) {
      throw new Error("ParentElement not supposed to be null.");
    }

    editorAPI.removeNodesInRange({
      fromNode: $$parentElement,
      fromOffset: 0,
      toNode: $$parentElement,
      toOffset: $$parentElement.$$childNodes.length,
    });

    const snapshotTimeline = editorAPI.getSnapshotTimeline();

    snapshotTimeline.registerSnapshotBoundary();

    const { line: sourcePlaceholderLine } = insertSourcePlaceholder({ blockComponentPlacement });

    snapshotTimeline.registerSnapshotBoundary();

    const selection = editorAPI.getEditorSelection();

    selection.setBoundaryPoints({
      fromNode: sourcePlaceholderLine,
      fromOffset: sourcePlaceholderLine.$$childNodes.length,
      toNode: sourcePlaceholderLine,
      toOffset: sourcePlaceholderLine.$$childNodes.length,
    });

    editorAPI.focus();
  });

  return () => {
    unsubscribeSwap();
  };
};
