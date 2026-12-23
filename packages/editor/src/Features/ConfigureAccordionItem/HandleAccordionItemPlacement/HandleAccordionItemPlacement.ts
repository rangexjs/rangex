import {
  insertAccordionItem,
  validateAccordionItemParams,
  wrapAccordionItem,
} from "#components/AccordionItem";
import { componentsName } from "#constants";
import type { CanPlaceOption } from "#engine-links";

import type {
  CanPlaceAccordionItemParams,
  CanPlaceAccordionItemResult,
  HandleAccordionItemPlacementParams,
} from "./HandleAccordionItemPlacement-types";

const placementOptions: CanPlaceOption = {
  scope: "nearest-multi-line",
  allowedComponents: [componentsName.accordionItem],
};

/*
 * Returns true if the selection can take an accordion item and its attrs are valid, otherwise warns with the reason.
 */
const canPlaceAccordionItem = ({
  selectionAllowed,
  attrValidators,
  attrs,
}: CanPlaceAccordionItemParams): CanPlaceAccordionItemResult => {
  if (!selectionAllowed) {
    console.warn("handleAccordionItemPlacement: selection can't take an accordion item.");
    return false;
  }

  const mismatches = validateAccordionItemParams({ attrValidators, attrs });

  if (mismatches) {
    console.warn("handleAccordionItemPlacement: params are invalid.", mismatches);
    return false;
  }

  return true;
};

/*
 * Handles inserting and wrapping accordion item components by selection, placing the caret
 * inside the newly created editable and registering a snapshot boundary. A selection that can't take
 * one, or invalid attrs, are ignored. Returns a cleanup function.
 */
export const handleAccordionItemPlacement = ({
  configPort,
  editorAPI,
  blockComponentPlacement,
  attrValidators,
}: HandleAccordionItemPlacementParams) => {
  const snapshotTimeline = editorAPI.getSnapshotTimeline();
  const selection = editorAPI.getEditorSelection();

  const unsubscribeInsert = configPort.onInsert(({ attrs }) => {
    const selectionAllowed = blockComponentPlacement.canInsertBySelection(placementOptions);

    if (!canPlaceAccordionItem({ selectionAllowed, attrValidators, attrs })) {
      return;
    }

    snapshotTimeline.syncCurrentSnapshotSelection();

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
    const selectionAllowed = blockComponentPlacement.canWrapBySelection(placementOptions);

    if (!canPlaceAccordionItem({ selectionAllowed, attrValidators, attrs })) {
      return;
    }

    const { fromText, fromOffset, toText, toOffset } = selection.getBoundaryPoints();

    snapshotTimeline.syncCurrentSnapshotSelection();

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
