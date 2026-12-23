import { insertTodoList, wrapTodoList } from "#components/TodoList";
import { componentsName } from "#constants";
import type { CanPlaceOption } from "#engine-links";

import { getLastListItemNestedEditable } from "../../_Utilities";
import type { HandleTodoListPlacementParams } from "./HandleTodoListPlacement-types";

const placementOptions: CanPlaceOption = {
  scope: "nearest-multi-line",
  allowedComponents: [componentsName.todoList],
};

/*
 * Handles inserting and wrapping todo list components by selection, placing the caret
 * inside the newly created line and registering a snapshot boundary. A selection that can't take
 * one is ignored. Returns a cleanup function.
 */
export const handleTodoListPlacement = ({
  configPort,
  editorAPI,
  blockComponentPlacement,
}: HandleTodoListPlacementParams) => {
  const snapshotTimeline = editorAPI.getSnapshotTimeline();
  const selection = editorAPI.getEditorSelection();

  const unsubscribeInsert = configPort.onInsert(() => {
    const canInsert = blockComponentPlacement.canInsertBySelection(placementOptions);

    if (!canInsert) {
      console.warn("handleTodoListPlacement: selection can't take a todo list.");
      return;
    }

    snapshotTimeline.syncCurrentSnapshotSelection();

    const { list } = insertTodoList({ blockComponentPlacement });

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

  const unsubscribeWrap = configPort.onWrap(() => {
    const canWrap = blockComponentPlacement.canWrapBySelection(placementOptions);

    if (!canWrap) {
      console.warn("handleTodoListPlacement: selection can't take a todo list.");
      return;
    }

    const { fromText, fromOffset, toText, toOffset } = selection.getBoundaryPoints();

    snapshotTimeline.syncCurrentSnapshotSelection();

    const { list } = wrapTodoList({
      blockComponentPlacement,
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
