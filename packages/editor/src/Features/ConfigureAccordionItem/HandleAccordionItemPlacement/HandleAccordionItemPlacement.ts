import {
  insertAccordionItem,
  validateAccordionItemPlacement,
  wrapAccordionItem,
} from "#components/AccordionItem";

import type {
  HandleAccordionItemPlacementParams,
  IsValidPlacementParams,
  IsValidPlacementResult,
} from "./HandleAccordionItemPlacement-types";

const isValidPlacement = ({
  configPort,
  attrs,
}: IsValidPlacementParams): IsValidPlacementResult => {
  const placementMismatch = validateAccordionItemPlacement({
    attrValidators: configPort.attrValidators,
    attrs,
  });

  if (placementMismatch) {
    console.warn(placementMismatch);
    return false;
  }

  return true;
};

/*
 * Handles inserting and wrapping accordion item components by selection, placing the caret
 * inside the newly created editable and registering a snapshot boundary. Returns a cleanup function.
 */
export const handleAccordionItemPlacement = ({
  configPort,
  editorAPI,
  blockComponentPlacement,
}: HandleAccordionItemPlacementParams) => {
  const snapshotTimeline = editorAPI.getSnapshotTimeline();
  const selection = editorAPI.getEditorSelection();

  const unsubscribeInsert = configPort.onInsert(({ attrs }) => {
    if (!isValidPlacement({ configPort, attrs })) {
      return;
    }

    const { summaryNestedEditable } = insertAccordionItem({ blockComponentPlacement, attrs });

    snapshotTimeline.registerSnapshotBoundary();

    selection.setBoundaryPoints({
      fromNode: summaryNestedEditable,
      fromOffset: 0,
      toNode: summaryNestedEditable,
      toOffset: 0,
    });

    editorAPI.focus();
  });

  const unsubscribeWrap = configPort.onWrap(({ attrs }) => {
    if (!isValidPlacement({ configPort, attrs })) {
      return;
    }

    const { fromText, fromOffset, toText, toOffset } = selection.getBoundaryPoints();

    const { bodyNestedEditable } = wrapAccordionItem({
      blockComponentPlacement,
      attrs,
      fromNode: fromText,
      fromOffset,
      toNode: toText,
      toOffset,
    });

    snapshotTimeline.registerSnapshotBoundary();

    selection.setBoundaryPoints({
      fromNode: bodyNestedEditable,
      fromOffset: bodyNestedEditable.$$childNodes.length,
      toNode: bodyNestedEditable,
      toOffset: bodyNestedEditable.$$childNodes.length,
    });

    editorAPI.focus();
  });

  return () => {
    unsubscribeInsert();
    unsubscribeWrap();
  };
};
