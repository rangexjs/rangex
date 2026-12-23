import { insertBlockQuote, wrapBlockQuote } from "#components/BlockQuote";
import { componentsName } from "#constants";
import type { CanPlaceOption } from "#engine-links";

import type { HandleBlockQuotePlacementParams } from "./HandleBlockQuotePlacement-types";

const placementOptions: CanPlaceOption = {
  scope: "nearest-multi-line",
  allowedComponents: [componentsName.blockQuote],
};

/*
 * Listens for insert and wrap requests and creates a block quote at the current selection,
 * placing the caret inside it. A selection that can't take one is ignored. Returns a cleanup function
 * that unsubscribes both listeners.
 */
export const handleBlockQuotePlacement = ({
  configPort,
  editorAPI,
  blockComponentPlacement,
}: HandleBlockQuotePlacementParams) => {
  const snapshotTimeline = editorAPI.getSnapshotTimeline();
  const selection = editorAPI.getEditorSelection();

  const unsubscribeInsert = configPort.onInsert(() => {
    const canInsert = blockComponentPlacement.canInsertBySelection(placementOptions);

    if (!canInsert) {
      console.warn("handleBlockQuotePlacement: selection can't take a block quote.");
      return;
    }

    snapshotTimeline.syncCurrentSnapshotSelection();

    const { nestedEditable } = insertBlockQuote({ blockComponentPlacement });

    snapshotTimeline.registerSnapshotBoundary();

    selection.setBoundaryPoints({
      fromNode: nestedEditable,
      fromOffset: nestedEditable.$$childNodes.length,
      toNode: nestedEditable,
      toOffset: nestedEditable.$$childNodes.length,
    });

    editorAPI.focus();
  });

  const unsubscribeWrap = configPort.onWrap(() => {
    const canWrap = blockComponentPlacement.canWrapBySelection(placementOptions);

    if (!canWrap) {
      console.warn("handleBlockQuotePlacement: selection can't take a block quote.");
      return;
    }

    const { fromText, fromOffset, toText, toOffset } = selection.getBoundaryPoints();

    snapshotTimeline.syncCurrentSnapshotSelection();

    const { nestedEditable } = wrapBlockQuote({
      blockComponentPlacement,
      fromNode: fromText,
      fromOffset,
      toNode: toText,
      toOffset,
    });

    snapshotTimeline.registerSnapshotBoundary();

    selection.setBoundaryPoints({
      fromNode: nestedEditable,
      fromOffset: nestedEditable.$$childNodes.length,
      toNode: nestedEditable,
      toOffset: nestedEditable.$$childNodes.length,
    });

    editorAPI.focus();
  });

  return () => {
    unsubscribeInsert();
    unsubscribeWrap();
  };
};
