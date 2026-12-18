import {
  nestedEditableRole,
  nestedEditableRoleSelector,
  type TableSectionLocalName,
} from "@rangex/core";

import { verticalAlignAttr } from "#constants";

import {
  getActiveTableCells,
  getCommonTableCellFromSelection,
  getComponentTable,
  getTableCapacity,
  isTableActive,
} from "../../_Utilities";
import type {
  HandleCellResizingParams,
  HandleCellTypeParams,
  HandleClearContentsParams,
  HandleInsertDeleteParams,
  HandleMergeSplitParams,
  HandleSelectionTypeParams,
  HandleTableContextMenuButtonsInteractionParams,
  HandleVerticalAlignmentParams,
} from "./HandleTableContextMenuButtonsInteraction-types";

const handleSelectionType = ({
  configHandle,
  editorAPI,
  getActiveTable,
}: HandleSelectionTypeParams) => {
  return configHandle.onChangeSectionType((type) => {
    const toSection: TableSectionLocalName = (
      {
        header: "thead",
        body: "tbody",
        footer: "tfoot",
      } as const
    )[type];

    const table = getActiveTable();

    if (!table) {
      return;
    }

    table.$$moveRowsToSection({
      type: "selection",
      toSection,
      tableCellTagMode: "section",
    });

    editorAPI.focus();
  });
};

const handleMergeSplit = ({
  configHandle,
  editorAPI,
  getActiveTable,
  limits,
}: HandleMergeSplitParams) => {
  return configHandle.onChangeMergeSplit((action) => {
    const table = getActiveTable();

    if (!table) {
      return;
    }

    const { canSplitHorizontally, canSplitVertically } = getTableCapacity({
      table,
      tableCell: getCommonTableCellFromSelection({ editorAPI }),
      limits,
    });

    const isWithinLimits =
      (action !== "splitHorizontally" || canSplitHorizontally) &&
      (action !== "splitVertically" || canSplitVertically);

    if (!isWithinLimits) {
      console.warn(`Table can't grow past its limits: ${action} was ignored.`);
      return;
    }

    ({
      mergeSelected: () => table.$$mergeCells({ type: "selection" }),
      mergeLeft: () => table.$$mergeCellTo({ type: "selection", direction: "left" }),
      mergeRight: () => table.$$mergeCellTo({ type: "selection", direction: "right" }),
      mergeUp: () => table.$$mergeCellTo({ type: "selection", direction: "up" }),
      mergeDown: () => table.$$mergeCellTo({ type: "selection", direction: "down" }),
      splitHorizontally: () => table.$$splitCell({ type: "selection", direction: "horizontal" }),
      splitVertically: () => table.$$splitCell({ type: "selection", direction: "vertical" }),
      splitFully: () => table.$$splitSpannedCells({ type: "selection" }),
    })[action]();

    editorAPI.focus();
  });
};

const handleInsertDelete = ({
  configHandle,
  editorAPI,
  getActiveTable,
  limits,
}: HandleInsertDeleteParams) => {
  return configHandle.onChangeInsertDelete((action) => {
    const table = getActiveTable();

    if (!table) {
      return;
    }

    const { canAddRow, canAddCol } = getTableCapacity({
      table,
      tableCell: getCommonTableCellFromSelection({ editorAPI }),
      limits,
    });

    const isRowInsert = action === "insertRowAbove" || action === "insertRowBelow";
    const isColInsert = action === "insertColumnLeft" || action === "insertColumnRight";

    const isWithinLimits = (!isRowInsert || canAddRow) && (!isColInsert || canAddCol);

    if (!isWithinLimits) {
      console.warn(`Table can't grow past its limits: ${action} was ignored.`);
      return;
    }

    ({
      insertRowAbove: () => table.$$insertRow({ type: "selection", direction: "up" }),
      insertRowBelow: () => table.$$insertRow({ type: "selection", direction: "down" }),
      insertColumnLeft: () => table.$$insertCol({ type: "selection", direction: "left" }),
      insertColumnRight: () => table.$$insertCol({ type: "selection", direction: "right" }),
      deleteRow: () => table.$$deleteRows({ type: "selection" }),
      deleteColumn: () => table.$$deleteCols({ type: "selection" }),
    })[action]();

    editorAPI.focus();
  });
};

const handleCellType = ({ configHandle, editorAPI, getActiveTable }: HandleCellTypeParams) => {
  return configHandle.onChangeCellType((action) => {
    const table = getActiveTable();

    if (!table) {
      return;
    }

    ({
      header: () =>
        table.$$changeTableCellsLocalName({
          type: "selection",
          toLocalName: "th",
        }),
      data: () =>
        table.$$changeTableCellsLocalName({
          type: "selection",
          toLocalName: "td",
        }),
    })[action]();

    editorAPI.focus();
  });
};

const handleVerticalAlignment = ({
  configHandle,
  editorAPI,
  getActiveTable,
}: HandleVerticalAlignmentParams) => {
  const snapshotTimeline = editorAPI.getSnapshotTimeline();

  return configHandle.onChangeVerticalAlignment((action) => {
    const table = getActiveTable();

    if (!table) {
      return;
    }

    const tableCells = getActiveTableCells({ editorAPI, table });

    for (const tableCell of tableCells) {
      const nestedEditable = tableCell.$$querySelector(nestedEditableRoleSelector);

      if (nestedEditable?.$$editorRole !== nestedEditableRole) {
        throw new Error("NestedEditable's type is invalid.");
      }

      nestedEditable.$$setAttribute(verticalAlignAttr.name, action);
    }

    snapshotTimeline.registerSnapshotBoundary();

    editorAPI.focus();
  });
};

const handleCellResizing = ({
  configHandle,
  editorAPI,
  getActiveTable,
}: HandleCellResizingParams) => {
  return configHandle.onChangeCellResizing((action) => {
    const table = getActiveTable();

    if (!table) {
      return;
    }

    const { gridAreaBounds } = table.$$getTableCellsGridArea({
      type: "selection",
    });

    const equalizeColumns = () => {
      const { startColIndex, endColIndex } = gridAreaBounds;
      const colGroups = [...table.$$colGroups];
      const count = endColIndex - startColIndex + 1;
      const totalSelectedWidth = colGroups
        .slice(startColIndex, endColIndex + 1)
        .reduce((sum, w) => sum + w, 0);
      const equalWidth = Math.floor(totalSelectedWidth / count);
      const remainder = totalSelectedWidth - equalWidth * count;

      /** The first columns take 1px each of the remainder, so none gets narrower than the average. */
      for (let i = startColIndex; i <= endColIndex; i++) {
        const extraWidth = i - startColIndex < remainder ? 1 : 0;

        colGroups[i] = equalWidth + extraWidth;
      }

      table.$$resizeCols({ colGroups });
    };

    const minimizeRows = () => {
      const { startRowIndex, endRowIndex } = gridAreaBounds;
      const rowGroups = [...table.$$rowGroups];

      for (let i = startRowIndex; i <= endRowIndex; i++) {
        rowGroups[i] = table.$$defaultRowHeight;
      }

      table.$$resizeRows({ rowGroups });
    };

    ({ equalizeColumns, minimizeRows })[action]();

    editorAPI.focus();
  });
};

const handleClearContents = ({
  configHandle,
  editorAPI,
  getActiveTable,
}: HandleClearContentsParams) => {
  const snapshotTimeline = editorAPI.getSnapshotTimeline();

  return configHandle.onClear(() => {
    const table = getActiveTable();

    if (!table) {
      return;
    }

    const tableCells = getActiveTableCells({ editorAPI, table });

    for (const tableCell of tableCells) {
      const nestedEditable = tableCell.$$querySelector(nestedEditableRoleSelector);

      if (nestedEditable?.$$editorRole !== nestedEditableRole) {
        throw new Error("NestedEditable's type is invalid.");
      }

      /** NestedEditable qualifies as a ContentFlowNode, making it a valid range boundary. */
      editorAPI.removeNodesInRange({
        fromNode: nestedEditable,
        fromOffset: 0,
        toNode: nestedEditable,
        toOffset: nestedEditable.$$childNodes.length,
      });
    }

    snapshotTimeline.registerSnapshotBoundary();

    editorAPI.focus();
  });
};

/*
 * Registers one table's handlers for every context menu button action (section type, merge/split, insert/delete, cell
 * type, vertical alignment, cell resizing, clear contents). An action does nothing while the table doesn't hold the
 * selection. Returns a cleanup function.
 */
export const handleTableContextMenuButtonsInteraction = ({
  configHandle,
  component,
  editorAPI,
  limits,
}: HandleTableContextMenuButtonsInteractionParams) => {
  const getActiveTable = () => {
    const table = getComponentTable({ component });

    const isActive = isTableActive({ editorAPI, table });

    if (!isActive) {
      return null;
    }

    return table;
  };

  const handlerParams = { configHandle, editorAPI, getActiveTable, limits };

  const sectionTypeCleanup = handleSelectionType(handlerParams);
  const mergeSplitCleanup = handleMergeSplit(handlerParams);
  const insertDeleteCleanup = handleInsertDelete(handlerParams);
  const cellTypeCleanup = handleCellType(handlerParams);
  const verticalAlignmentCleanup = handleVerticalAlignment(handlerParams);
  const cellResizingCleanup = handleCellResizing(handlerParams);
  const clearContentsCleanup = handleClearContents(handlerParams);

  return () => {
    sectionTypeCleanup();
    mergeSplitCleanup();
    insertDeleteCleanup();
    cellTypeCleanup();
    verticalAlignmentCleanup();
    cellResizingCleanup();
    clearContentsCleanup();
  };
};
