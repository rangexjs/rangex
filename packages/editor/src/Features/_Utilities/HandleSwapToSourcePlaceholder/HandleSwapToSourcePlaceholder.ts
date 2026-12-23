import { insertSourcePlaceholder } from "#components/SourcePlaceholder";
import { componentsName } from "#constants";

import type { HandleSwapToSourcePlaceholderParams } from "./HandleSwapToSourcePlaceholder-types";

/*
 * Wires a handle's swap command to the engine: when the SourcePlaceholder is available, clears the line of the handle's
 * component, registers a snapshot boundary, and inserts a SourcePlaceholder in its place. Returns a cleanup function.
 */
export const handleSwapToSourcePlaceholder = ({
  configPort,
  component,
  editorAPI,
  componentsStore,
  blockComponentPlacement,
}: HandleSwapToSourcePlaceholderParams) => {
  const unsubscribeSwap = configPort.onSwap(() => {
    if (!componentsStore.has(componentsName.sourcePlaceholder)) {
      return;
    }

    const { $$parentElement: line } = component;

    if (!line) {
      return;
    }

    const snapshotTimeline = editorAPI.getSnapshotTimeline();

    snapshotTimeline.syncCurrentSnapshotSelection();

    editorAPI.removeNodesInRange({
      fromNode: line,
      fromOffset: 0,
      toNode: line,
      toOffset: line.$$childNodes.length,
    });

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
