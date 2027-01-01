import type { TableActionsState } from "../../TableAdapter-types";

/*
 * Every table action disabled: the state of a table that doesn't hold the selection.
 */
export const disabledTableActions: TableActionsState = {
  sectionType: {
    header: { disabled: true },
    body: { disabled: true },
    footer: { disabled: true },
  },
  mergeSplit: {
    mergeSelected: { disabled: true },
    mergeUp: { disabled: true },
    mergeDown: { disabled: true },
    mergeLeft: { disabled: true },
    mergeRight: { disabled: true },
    splitHorizontally: { disabled: true },
    splitVertically: { disabled: true },
    splitFully: { disabled: true },
  },
  insertDelete: {
    insertRowAbove: { disabled: true },
    insertRowBelow: { disabled: true },
    insertColumnLeft: { disabled: true },
    insertColumnRight: { disabled: true },
    deleteRow: { disabled: true },
    deleteColumn: { disabled: true },
  },
  cellType: {
    header: { disabled: true },
    data: { disabled: true },
  },
  headerColumn: { disabled: true },
  verticalAlignment: {
    start: { disabled: true },
    center: { disabled: true },
    end: { disabled: true },
  },
  cellResizing: {
    equalizeColumns: { disabled: true },
    minimizeRows: { disabled: true },
  },
  clearContents: { disabled: true },
  touchCellSelection: { disabled: true },
};
