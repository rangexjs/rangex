import { insertList, wrapList } from "#components/List";
import { componentsName } from "#constants";
import type { CanPlaceOption } from "#engine-links";

import { getLastListItemNestedEditable } from "../../_Utilities";
import type { HandleListPlacementParams } from "./HandleListPlacement-types";

const placementOptions: CanPlaceOption = {
  scope: "nearest-multi-line",
  allowedComponents: [componentsName.list],
};

/*
 * Listens for insert and wrap requests and creates a list of the requested type at the current
 * selection, placing the caret inside its last item. A selection that can't take one is ignored.
 * Returns a cleanup function for both listeners.
 */
export const handleListPlacement = ({
  configPort,
  editorAPI,
  blockComponentPlacement,
}: HandleListPlacementParams) => {
  const snapshotTimeline = editorAPI.getSnapshotTimeline();
  const selection = editorAPI.getEditorSelection();

  const unsubscribeInsert = configPort.onInsert(({ localName }) => {
    const canInsert = blockComponentPlacement.canInsertBySelection(placementOptions);

    if (!canInsert) {
      console.warn("handleListPlacement: selection can't take a list.");
      return;
    }

    snapshotTimeline.syncCurrentSnapshotSelection();

    const { list } = insertList({ blockComponentPlacement, localName });

    const nestedEditable = getLastListItemNestedEditable({ list });

    snapshotTimeline.registerSnapshotBoundary();

    selection.setBoundaryPoints({
      fromNode: nestedEditable,
      fromOffset: nestedEditable.$$childNodes.length,
      toNode: nestedEditable,
      toOffset: nestedEditable.$$childNodes.length,
    });

    editorAPI.focus();
  });

  const unsubscribeWrap = configPort.onWrap(({ localName }) => {
    const canWrap = blockComponentPlacement.canWrapBySelection(placementOptions);

    if (!canWrap) {
      console.warn("handleListPlacement: selection can't take a list.");
      return;
    }

    const { fromText, fromOffset, toText, toOffset } = selection.getBoundaryPoints();

    snapshotTimeline.syncCurrentSnapshotSelection();

    const { list } = wrapList({
      blockComponentPlacement,
      localName,
      fromNode: fromText,
      fromOffset,
      toNode: toText,
      toOffset,
    });

    const nestedEditable = getLastListItemNestedEditable({ list });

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
