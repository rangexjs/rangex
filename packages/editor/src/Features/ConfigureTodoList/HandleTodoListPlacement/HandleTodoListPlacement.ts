import { insertTodoList, wrapTodoList } from "#components/TodoList";

import { getLastListItemNestedEditable } from "../../_Utilities";
import type { HandleTodoListPlacementParams } from "./HandleTodoListPlacement-types";

/*
 * Handles inserting and wrapping todo list components by selection, placing the caret
 * inside the newly created line and registering a snapshot boundary. Returns a cleanup function.
 */
export const handleTodoListPlacement = ({
  configPort,
  editorAPI,
  blockComponentPlacement,
}: HandleTodoListPlacementParams) => {
  const snapshotTimeline = editorAPI.getSnapshotTimeline();
  const selection = editorAPI.getEditorSelection();

  const unsubscribeInsert = configPort.onInsert(() => {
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
    const { fromText, fromOffset, toText, toOffset } = selection.getBoundaryPoints();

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
