import { insertCodeBlock, validateCodeBlockParams, wrapCodeBlock } from "#components/CodeBlock";
import { componentsName } from "#constants";
import type { CanPlaceOption } from "#engine-links";

import { getLastListItemNestedEditable } from "../../_Utilities";
import type {
  CanPlaceCodeBlockParams,
  CanPlaceCodeBlockResult,
  HandleCodeBlockPlacementParams,
} from "./HandleCodeBlockPlacement-types";

const placementOptions: CanPlaceOption = {
  scope: "nearest-multi-line",
  allowedComponents: [componentsName.codeBlock],
};

/*
 * Returns true if the selection can take a code block and its params are valid, otherwise warns with the reason.
 */
const canPlaceCodeBlock = ({
  selectionAllowed,
  language,
  theme,
}: CanPlaceCodeBlockParams): CanPlaceCodeBlockResult => {
  if (!selectionAllowed) {
    console.warn("handleCodeBlockPlacement: selection can't take a code block.");
    return false;
  }

  const mismatches = validateCodeBlockParams({ language, theme });

  if (mismatches) {
    console.warn("handleCodeBlockPlacement: params are invalid.", mismatches);
    return false;
  }

  return true;
};

/*
 * Handles inserting and wrapping code block components by selection, placing the caret
 * inside the newly created line and registering a snapshot boundary. A selection that can't take
 * one, or an invalid language or theme, is ignored. Returns a cleanup function.
 */
export const handleCodeBlockPlacement = ({
  configPort,
  editorAPI,
  blockComponentPlacement,
}: HandleCodeBlockPlacementParams) => {
  const snapshotTimeline = editorAPI.getSnapshotTimeline();
  const selection = editorAPI.getEditorSelection();

  const unsubscribeInsert = configPort.onInsert(({ language, theme }) => {
    const selectionAllowed = blockComponentPlacement.canInsertBySelection(placementOptions);

    if (!canPlaceCodeBlock({ selectionAllowed, language, theme })) {
      return;
    }

    snapshotTimeline.syncCurrentSnapshotSelection();

    const { list } = insertCodeBlock({ blockComponentPlacement, language, theme });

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

  const unsubscribeWrap = configPort.onWrap(({ language, theme }) => {
    const selectionAllowed = blockComponentPlacement.canWrapBySelection(placementOptions);

    if (!canPlaceCodeBlock({ selectionAllowed, language, theme })) {
      return;
    }

    const { fromText, fromOffset, toText, toOffset } = selection.getBoundaryPoints();

    snapshotTimeline.syncCurrentSnapshotSelection();

    const { list } = wrapCodeBlock({
      blockComponentPlacement,
      language,
      theme,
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
