import { insertCodeBlock, validateCodeBlockParams, wrapCodeBlock } from "#components/CodeBlock";

import { getLastListItemNestedEditable } from "../../_Utilities";
import type {
  HandleCodeBlockPlacementParams,
  IsValidPlacementParams,
  IsValidPlacementResult,
} from "./HandleCodeBlockPlacement-types";

const isValidPlacement = ({ language, theme }: IsValidPlacementParams): IsValidPlacementResult => {
  const mismatches = validateCodeBlockParams({ language, theme });

  if (mismatches) {
    console.warn("handleCodeBlockPlacement: params are invalid.", mismatches);
    return false;
  }

  return true;
};

/*
 * Handles inserting and wrapping code block components by selection, placing the caret
 * inside the newly created line and registering a snapshot boundary. An invalid language or theme
 * is ignored. Returns a cleanup function.
 */
export const handleCodeBlockPlacement = ({
  configPort,
  editorAPI,
  blockComponentPlacement,
}: HandleCodeBlockPlacementParams) => {
  const snapshotTimeline = editorAPI.getSnapshotTimeline();
  const selection = editorAPI.getEditorSelection();

  const unsubscribeInsert = configPort.onInsert(({ language, theme }) => {
    if (!isValidPlacement({ language, theme })) {
      return;
    }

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
    if (!isValidPlacement({ language, theme })) {
      return;
    }

    const { fromText, fromOffset, toText, toOffset } = selection.getBoundaryPoints();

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
