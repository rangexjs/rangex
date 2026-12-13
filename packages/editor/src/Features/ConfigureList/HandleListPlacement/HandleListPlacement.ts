import { insertList, wrapList } from "#components/List";

import { getLastListItemNestedEditable } from "../../_Utilities";
import type { HandleListPlacementParams } from "./HandleListPlacement-types";

/*
 * Listens for insert and wrap requests and creates a list of the requested type at the current
 * selection, placing the caret inside its last item. Returns a cleanup function for both listeners.
 */
export const handleListPlacement = ({
  configPort,
  editorAPI,
  blockComponentPlacement,
}: HandleListPlacementParams) => {
  const snapshotTimeline = editorAPI.getSnapshotTimeline();
  const selection = editorAPI.getEditorSelection();

  const unsubscribeInsert = configPort.onInsert(({ localName }) => {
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
    const { fromText, fromOffset, toText, toOffset } = selection.getBoundaryPoints();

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
