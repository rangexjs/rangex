import { insertSourcePlaceholder } from "#components/SourcePlaceholder";
import { componentsName } from "#constants";

import type { HandleSwapToSourcePlaceholderNextParams } from "./HandleSwapToSourcePlaceholderNext-types";

/*
 * Wires a handle's swap command to the engine: when the SourcePlaceholder is available, clears the line of the handle's
 * component, registers a snapshot boundary, and inserts a SourcePlaceholder in its place. Returns a cleanup function.
 */
export const handleSwapToSourcePlaceholderNext = ({
  configPort,
  component,
  editorAPI,
  componentsStore,
  blockComponentPlacement,
}: HandleSwapToSourcePlaceholderNextParams) => {
  const unsubscribeSwap = configPort.onSwap(() => {
    if (!componentsStore.has(componentsName.sourcePlaceholder)) {
      return;
    }

    const { $$parentElement: line } = component;

    if (!line) {
      return;
    }

    editorAPI.removeNodesInRange({
      fromNode: line,
      fromOffset: 0,
      toNode: line,
      toOffset: line.$$childNodes.length,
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
