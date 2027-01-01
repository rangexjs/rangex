import { nestedEditableRole, nestedEditableRoleSelector } from "@rangex/core";

import type { TableActionsState } from "#adapters/Table";
import { verticalAlignAttr } from "#constants";

import {
  getActiveTableCells,
  getCommonTableCellFromSelection,
  getTableCapacity,
  isTableCellEmpty,
} from "../../../_Utilities";
import { getHeaderColumnState } from "./GetHeaderColumnState";
import type {
  CellTypeState,
  GetCellTypeButtonsStateParams,
  GetCellTypeButtonsStateResult,
  GetSectionTypeButtonsStateParams,
  GetSectionTypeButtonsStateResult,
  GetTableActionsStateParams,
  GetVerticalAlignmentButtonsStateParams,
  IsClearContentsDisabledParams,
  IsClearContentsDisabledResult,
  SectionTypeState,
  VerticalAlignmentState,
} from "./GetTableActionsState-types";
import { resolveReason } from "./ResolveReason";

/*
 * Marks the sections the active cells' rows are in. Several are marked when the rows are in different sections.
 */
const getSectionTypeButtonsState = ({
  editorAPI,
  table,
}: GetSectionTypeButtonsStateParams): GetSectionTypeButtonsStateResult => {
  const activeTableCells = getActiveTableCells({ editorAPI, table });

  const sectionTypeState: SectionTypeState = { header: false, body: false, footer: false };

  for (const tableCell of activeTableCells) {
    const tableRow = tableCell.$$parentElement;

    if (!tableRow) {
      throw new Error("TableCell must be inside a TableRow.");
    }

    const tableSection = tableRow.$$parentElement;

    if (!tableSection) {
      throw new Error("TableRow must be inside a TableSection.");
    }

    const { $$localName } = tableSection;

    sectionTypeState.header ||= $$localName === "thead";
    sectionTypeState.body ||= $$localName === "tbody";
    sectionTypeState.footer ||= $$localName === "tfoot";
  }

  return sectionTypeState;
};

/**
 * Both header and data can be true at the same time when the active selection contains
 * a mix of `<th>` and `<td>` cells — the UI reflects the actual state of each cell
 * rather than enforcing a single-choice model.
 */
const getCellTypeButtonsState = ({
  editorAPI,
  table,
}: GetCellTypeButtonsStateParams): GetCellTypeButtonsStateResult => {
  const activeTableCells = getActiveTableCells({ editorAPI, table });

  const cellTypeState: CellTypeState = { header: false, data: false };

  for (const tableCell of activeTableCells) {
    const { $$localName } = tableCell;

    cellTypeState.header ||= $$localName === "th";
    cellTypeState.data ||= $$localName === "td";
  }

  return cellTypeState;
};

const getVerticalAlignmentButtonsState = ({
  editorAPI,
  table,
}: GetVerticalAlignmentButtonsStateParams) => {
  const activeTableCells = getActiveTableCells({ editorAPI, table });

  const verticalAlignmentState: VerticalAlignmentState = {
    start: false,
    center: false,
    end: false,
  };

  for (const tableCell of activeTableCells) {
    const nestedEditable = tableCell.$$querySelector(nestedEditableRoleSelector);

    if (nestedEditable?.$$editorRole !== nestedEditableRole) {
      throw new Error("nestedEditable's type is invalid.");
    }

    const verticalAlign = nestedEditable.getAttribute(verticalAlignAttr.name);

    // Without the attribute, the cell is top-aligned
    verticalAlignmentState.start ||=
      verticalAlign === null || verticalAlign === verticalAlignAttr.value.start;
    verticalAlignmentState.center ||= verticalAlign === verticalAlignAttr.value.center;
    verticalAlignmentState.end ||= verticalAlign === verticalAlignAttr.value.end;
  }

  return verticalAlignmentState;
};

const isClearContentsDisabled = ({
  editorAPI,
  table,
}: IsClearContentsDisabledParams): IsClearContentsDisabledResult => {
  const activeTableCells = getActiveTableCells({ editorAPI, table });

  const everyCellEmpty = activeTableCells.every((tableCell) => isTableCellEmpty({ tableCell }));

  return everyCellEmpty;
};

/*
 * Returns the state of every table action for the table's current selection: whether it's disabled, and why, and
 * whether it's checked.
 */
export const getTableActionsState = ({
  editorAPI,
  table,
  limits,
  headerColumnMode,
}: GetTableActionsStateParams): TableActionsState => {
  const mergeCellsValidityState = table.$$checkMergeCells({
    type: "selection",
  });
  const { mergeLeft, mergeRight, mergeUp, mergeDown } = table.$$checkMergeCellTo({
    type: "selection",
  });
  const splitValidityState = table.$$checkSplitCell({ type: "selection" });
  const splitSpannedValidityState = table.$$checkSplitSpannedCells({
    type: "selection",
  });
  const moveRowsToSectionValidityState = table.$$checkMoveRowsToSection({
    type: "selection",
  });
  const insertRowValidityState = table.$$checkInsertRow({ type: "selection" });
  const insertColValidityState = table.$$checkInsertCol({ type: "selection" });
  const deleteRowsValidityState = table.$$checkDeleteRows({
    type: "selection",
  });
  const deleteColsValidityState = table.$$checkDeleteCols({
    type: "selection",
  });

  const tableCapacity = getTableCapacity({
    table,
    tableCell: getCommonTableCellFromSelection({ editorAPI }),
    limits,
  });

  const insertRowReason = resolveReason([
    [insertRowValidityState.canInsert, "insertNotAllowed"],
    [tableCapacity.canAddRow, "maxRows"],
  ]);

  const insertColReason = resolveReason([
    [insertColValidityState.canInsert, "insertNotAllowed"],
    [tableCapacity.canAddCol, "maxCols"],
  ]);

  const mergeCellsReason = resolveReason([
    [mergeCellsValidityState.hasMultipleCells, "notMultipleCells"],
    [mergeCellsValidityState.isSameSection, "differentSections"],
  ]);

  const mergeLeftReason = resolveReason([
    [mergeLeft.hasSingleCell, "notSingleCell"],
    [mergeLeft.hasNeighbor, "noNeighbor"],
    [mergeLeft.isColSpanAligned, "spanMismatch"],
  ]);

  const mergeRightReason = resolveReason([
    [mergeRight.hasSingleCell, "notSingleCell"],
    [mergeRight.hasNeighbor, "noNeighbor"],
    [mergeRight.isColSpanAligned, "spanMismatch"],
  ]);

  const mergeUpReason = resolveReason([
    [mergeUp.hasSingleCell, "notSingleCell"],
    [mergeUp.hasNeighbor, "noNeighbor"],
    [mergeUp.isRowSpanAligned, "spanMismatch"],
    [mergeUp.isSameSection, "differentSections"],
  ]);

  const mergeDownReason = resolveReason([
    [mergeDown.hasSingleCell, "notSingleCell"],
    [mergeDown.hasNeighbor, "noNeighbor"],
    [mergeDown.isRowSpanAligned, "spanMismatch"],
    [mergeDown.isSameSection, "differentSections"],
  ]);

  const splitHorizontallyReason = resolveReason([
    [splitValidityState.horizontal.hasSingleCell, "notSingleCell"],
    [tableCapacity.canSplitHorizontally, "maxCols"],
  ]);

  const splitVerticallyReason = resolveReason([
    [splitValidityState.vertical.hasSingleCell, "notSingleCell"],
    [tableCapacity.canSplitVertically, "maxRows"],
  ]);

  const splitFullyReason = resolveReason([[splitSpannedValidityState.isSpanned, "notSpanned"]]);

  const moveToHeadReason = resolveReason([
    [moveRowsToSectionValidityState.canMoveToHead, "alreadyInSection"],
  ]);

  const moveToBodyReason = resolveReason([
    [moveRowsToSectionValidityState.canMoveToBody, "alreadyInSection"],
  ]);

  const moveToFootReason = resolveReason([
    [moveRowsToSectionValidityState.canMoveToFoot, "alreadyInSection"],
  ]);

  const deleteRowReason = resolveReason([[deleteRowsValidityState.canDelete, "deleteNotAllowed"]]);

  const deleteColReason = resolveReason([[deleteColsValidityState.canDelete, "deleteNotAllowed"]]);

  const hasMultipleTableCells = table.$$tableCells.length > 1;

  const touchCellSelectionReason = resolveReason([[hasMultipleTableCells, "singleCell"]]);

  const sectionTypeState = getSectionTypeButtonsState({ editorAPI, table });

  const cellTypeState = getCellTypeButtonsState({ editorAPI, table });

  const verticalAlignmentState = getVerticalAlignmentButtonsState({
    editorAPI,
    table,
  });

  const clearContentsDisabled = isClearContentsDisabled({ editorAPI, table });

  const headerColumnState = getHeaderColumnState({ table, headerColumnMode });

  const actions: TableActionsState = {
    sectionType: {
      header: {
        disabled: !moveRowsToSectionValidityState.canMoveToHead,
        checked: sectionTypeState.header,
        reason: moveToHeadReason,
      },
      body: {
        disabled: !moveRowsToSectionValidityState.canMoveToBody,
        checked: sectionTypeState.body,
        reason: moveToBodyReason,
      },
      footer: {
        disabled: !moveRowsToSectionValidityState.canMoveToFoot,
        checked: sectionTypeState.footer,
        reason: moveToFootReason,
      },
    },
    mergeSplit: {
      mergeSelected: {
        disabled: !mergeCellsValidityState.canMerge,
        reason: mergeCellsReason,
      },
      mergeLeft: { disabled: !mergeLeft.canMerge, reason: mergeLeftReason },
      mergeRight: { disabled: !mergeRight.canMerge, reason: mergeRightReason },
      mergeUp: { disabled: !mergeUp.canMerge, reason: mergeUpReason },
      mergeDown: { disabled: !mergeDown.canMerge, reason: mergeDownReason },
      splitHorizontally: {
        disabled: !(splitValidityState.horizontal.canSplit && tableCapacity.canSplitHorizontally),
        reason: splitHorizontallyReason,
      },
      splitVertically: {
        disabled: !(splitValidityState.vertical.canSplit && tableCapacity.canSplitVertically),
        reason: splitVerticallyReason,
      },
      splitFully: {
        disabled: !splitSpannedValidityState.canSplit,
        reason: splitFullyReason,
      },
    },
    insertDelete: {
      insertRowAbove: {
        disabled: !(insertRowValidityState.canInsert && tableCapacity.canAddRow),
        reason: insertRowReason,
      },
      insertRowBelow: {
        disabled: !(insertRowValidityState.canInsert && tableCapacity.canAddRow),
        reason: insertRowReason,
      },
      insertColumnLeft: {
        disabled: !(insertColValidityState.canInsert && tableCapacity.canAddCol),
        reason: insertColReason,
      },
      insertColumnRight: {
        disabled: !(insertColValidityState.canInsert && tableCapacity.canAddCol),
        reason: insertColReason,
      },
      deleteRow: {
        disabled: !deleteRowsValidityState.canDelete,
        reason: deleteRowReason,
      },
      deleteColumn: {
        disabled: !deleteColsValidityState.canDelete,
        reason: deleteColReason,
      },
    },
    cellType: {
      header: { disabled: false, checked: cellTypeState.header },
      data: { disabled: false, checked: cellTypeState.data },
    },
    headerColumn: headerColumnState,
    verticalAlignment: {
      start: { disabled: false, checked: verticalAlignmentState.start },
      center: { disabled: false, checked: verticalAlignmentState.center },
      end: { disabled: false, checked: verticalAlignmentState.end },
    },
    cellResizing: {
      equalizeColumns: { disabled: false },
      minimizeRows: { disabled: false },
    },
    clearContents: { disabled: clearContentsDisabled },
    touchCellSelection: { disabled: !hasMultipleTableCells, reason: touchCellSelectionReason },
  };

  return actions;
};
