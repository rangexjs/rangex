import {
  type BlockComponent,
  type EditorElement,
  nestedEditableRole,
  nestedEditableRoleSelector,
  snapshotBeforeAddEventType,
  tableColRole,
  tableColRoleSelector,
} from "@rangex/core";

import { getTableParts } from "#components/Table";
import { createAnchoredOverlayController, createOverlayTrigger } from "#engine-links";
import { assertNever } from "#utilities";

import { isTableCellEmpty } from "../../_Utilities";
import { getTableColRect } from "./GetTableColRect";
import type {
  AddLastParams,
  CanAddParams,
  DeleteGroupParams,
  EnsureExactWidthParams,
  GetEdgeOffsetParams,
  GetEdgeParams,
  GetLastGroupParams,
  GetTableColsParams,
  GetTableColsResult,
  HandleTableEdgeHandlesParams,
  RemoveLastGroupParams,
  ResolveEdgeDragParams,
  RestoreFullWidthParams,
  TableEdgeDragState,
  TableEdgeGroup,
} from "./HandleTableEdgeHandles-types";

// A row or column is added once the pointer is past the edge by this ratio of the default size
const addThresholdRatio = 0.6;

/*
 * The last row or column group is removed once the pointer is past the edge it leaves behind by at most this ratio of
 * the default size. It stays below addThresholdRatio, so a removal never re-adds a row or column, however large the
 * group is.
 */
const removeLandingRatio = 0.3;

// The pointer must also cover at least this ratio of the group, so a group narrower than the default isn't removed early
const removeMinCoverRatio = 0.7;

// A pointer moving less than this (px) between pointerdown and pointerup is a click
const clickTolerance = 3;

// The stored column widths are rounded, so the table's width can differ by this much (px) between the WidthModes
const widthTolerance = 1;

const getTableCols = ({ table }: GetTableColsParams): GetTableColsResult => {
  const elements = table.$$querySelectorAll(tableColRoleSelector);

  const tableCols = elements.map((element) => {
    if (element.$$editorRole !== tableColRole) {
      throw new Error("TableCol's type is invalid.");
    }

    return element;
  });

  return tableCols;
};

/**
 * The client coordinate of the table's last row bottom, or last column right edge.
 */
const getEdge = ({ axis, table }: GetEdgeParams) => {
  if (axis === "row") {
    const lastGridRow = table.$$tableGrid.at(-1);

    if (!lastGridRow) {
      throw new Error("TableGrid can't be empty.");
    }

    const { bottom } = lastGridRow.tableRow.getBoundingClientRect();

    return bottom;
  }

  if (axis === "col") {
    const tableCols = getTableCols({ table });

    const lastTableCol = tableCols.at(-1);

    if (!lastTableCol) {
      throw new Error("TableCols can't be empty.");
    }

    const { right } = getTableColRect({ table, tableCol: lastTableCol });

    return right;
  }

  return assertNever(axis);
};

/**
 * The edge's distance from the table's top (rows) or left (columns), so scrolling doesn't change it.
 */
const getEdgeOffset = ({ axis, table }: GetEdgeOffsetParams) => {
  const edge = getEdge({ axis, table });

  const { top, left } = table.getBoundingClientRect();

  const origin = { row: top, col: left }[axis];

  const edgeOffset = edge - origin;

  return edgeOffset;
};

/**
 * The last row (or column) together with every row (or column) a cell in it spans into: the cells in them, and the
 * client coordinate where the group starts. A group covering the whole table can't be removed.
 */
const getLastGroup = ({ axis, table }: GetLastGroupParams): TableEdgeGroup => {
  const { $$tableGrid } = table;

  if (axis === "row") {
    const lastGridRow = $$tableGrid.at(-1);
    const firstTableCell = lastGridRow?.cells.at(0);

    if (!firstTableCell) {
      throw new Error("TableGrid can't be empty.");
    }

    const { tableCellsInFullRowGridArea, fullRowGridAreaBounds } =
      table.$$getTableCellsFullRowGridArea({ type: "explicit", tableCells: [firstTableCell] });

    const { startRowIndex } = fullRowGridAreaBounds;

    const startGridRow = $$tableGrid.at(startRowIndex);

    if (!startGridRow) {
      throw new Error("GridRow can't be undefined.");
    }

    const { top } = startGridRow.tableRow.getBoundingClientRect();

    return {
      tableCells: tableCellsInFullRowGridArea,
      start: top,
      isWholeTable: startRowIndex === 0,
    };
  }

  if (axis === "col") {
    const firstGridRow = $$tableGrid.at(0);
    const lastTableCell = firstGridRow?.cells.at(-1);

    if (!lastTableCell) {
      throw new Error("TableGrid can't be empty.");
    }

    const { tableCellsInFullColGridArea, fullColGridAreaBounds } =
      table.$$getTableCellsFullColGridArea({ type: "explicit", tableCells: [lastTableCell] });

    const { startColIndex } = fullColGridAreaBounds;

    const tableCols = getTableCols({ table });

    const startTableCol = tableCols.at(startColIndex);

    if (!startTableCol) {
      throw new Error("TableCol can't be undefined.");
    }

    const { left } = getTableColRect({ table, tableCol: startTableCol });

    return {
      tableCells: tableCellsInFullColGridArea,
      start: left,
      isWholeTable: startColIndex === 0,
    };
  }

  return assertNever(axis);
};

const canAdd = ({ limits, axis, table }: CanAddParams) => {
  const { maxRows, maxCols } = limits;

  if (axis === "row") {
    const isBelowLimit = table.$$rowGroups.length < maxRows;

    return isBelowLimit;
  }

  if (axis === "col") {
    const isBelowLimit = table.$$colGroups.length < maxCols;

    return isBelowLimit;
  }

  return assertNever(axis);
};

/**
 * Before the first column is added or removed, a table in the "full" WidthMode switches to the "exact" WidthMode,
 * keeping its rendered widths. Otherwise a new column would shrink the others instead of widening the table.
 */
const ensureExactWidth = ({ dragState }: EnsureExactWidthParams) => {
  const { axis, table } = dragState;

  if (axis !== "col" || table.$$widthMode !== "full") {
    return;
  }

  const stored = [...table.$$colGroups];
  const rendered = table.$$getRenderedColGroups();

  dragState.fullWidthColGroups = { stored, rendered };

  table.$$resizeCols({ colGroups: rendered });

  table.$$widthMode = "exact";
};

/**
 * Switches a table that started the drag in the "full" WidthMode back to it, unless that would stretch its columns. If
 * the drag ends with the same columns it started with, their stored widths are restored too.
 */
const restoreFullWidth = ({ dragState }: RestoreFullWidthParams) => {
  const { table, fullWidthColGroups } = dragState;

  if (!fullWidthColGroups) {
    return;
  }

  const { width: exactWidth } = table.getBoundingClientRect();

  table.$$widthMode = "full";

  const { width: fullWidth } = table.getBoundingClientRect();

  if (fullWidth > exactWidth + widthTolerance) {
    table.$$widthMode = "exact";

    return;
  }

  const { stored, rendered } = fullWidthColGroups;
  const { $$colGroups } = table;

  const hasSameCols =
    $$colGroups.length === rendered.length &&
    $$colGroups.every((width, index) => width === rendered[index]);

  if (!hasSameCols) {
    return;
  }

  table.$$resizeCols({ colGroups: stored });
};

/**
 * Adds a row after the last row, or a column after the last column.
 */
const addLast = ({ dragState }: AddLastParams) => {
  const { axis, table } = dragState;

  ensureExactWidth({ dragState });

  dragState.hasChanged = true;

  const { $$tableGrid } = table;

  if (axis === "row") {
    const lastGridRow = $$tableGrid.at(-1);
    const firstTableCell = lastGridRow?.cells.at(0);

    if (!firstTableCell) {
      throw new Error("TableGrid can't be empty.");
    }

    table.$$insertRow({ type: "explicit", tableCell: firstTableCell, direction: "down" });

    return;
  }

  if (axis === "col") {
    const firstGridRow = $$tableGrid.at(0);
    const lastTableCell = firstGridRow?.cells.at(-1);

    if (!lastTableCell) {
      throw new Error("TableGrid can't be empty.");
    }

    table.$$insertCol({ type: "explicit", tableCell: lastTableCell, direction: "right" });

    return;
  }

  assertNever(axis);
};

const deleteGroup = ({ axis, table, tableCells }: DeleteGroupParams) => {
  if (axis === "row") {
    table.$$deleteRows({ type: "explicit", tableCells });

    return;
  }

  if (axis === "col") {
    table.$$deleteCols({ type: "explicit", tableCells });

    return;
  }

  assertNever(axis);
};

/**
 * Removes the last row or column group, then moves the caret into the table's last cell, as removing moves it to the
 * table's start.
 */
const removeLastGroup = ({ editorAPI, dragState, group }: RemoveLastGroupParams) => {
  const { axis, table } = dragState;

  ensureExactWidth({ dragState });

  dragState.hasChanged = true;

  const tableCells = [...group.tableCells];

  deleteGroup({ axis, table, tableCells });

  const lastGridRow = table.$$tableGrid.at(-1);
  const lastTableCell = lastGridRow?.cells.at(-1);

  if (!lastTableCell) {
    throw new Error("TableGrid can't be empty.");
  }

  const nestedEditable = lastTableCell.$$querySelector(nestedEditableRoleSelector);

  if (nestedEditable?.$$editorRole !== nestedEditableRole) {
    throw new Error("NestedEditable's type is invalid.");
  }

  const selection = editorAPI.getEditorSelection();

  selection.setBoundaryPoints({
    fromNode: nestedEditable,
    fromOffset: 0,
    toNode: nestedEditable,
    toOffset: 0,
  });
};

/**
 * Adds rows (or columns) while the pointer is past the table's edge, and removes the last group while the pointer
 * covers it, as long as every cell in it is empty. A fast pointer can cross several of them in one move.
 */
const resolveEdgeDrag = ({
  limits,
  editorAPI,
  dragState,
  pointerOffset,
}: ResolveEdgeDragParams) => {
  const { axis, table } = dragState;

  const { maxRows, maxCols } = limits;

  const maxSteps = maxRows + maxCols;

  for (let step = 0; step < maxSteps; step++) {
    const edgeOffset = getEdgeOffset({ axis, table });

    const defaultSize = { row: table.$$defaultRowHeight, col: table.$$defaultColWidth }[axis];

    const shouldAdd = pointerOffset - edgeOffset > defaultSize * addThresholdRatio;

    if (shouldAdd) {
      const isBelowLimit = canAdd({ limits, axis, table });

      if (!isBelowLimit) {
        return;
      }

      addLast({ dragState });
      continue;
    }

    const group = getLastGroup({ axis, table });

    const edge = getEdge({ axis, table });

    const groupSize = edge - group.start;

    const coveredSize = edgeOffset - pointerOffset;

    const landingCoverSize = groupSize - defaultSize * removeLandingRatio;

    const minCoverSize = groupSize * removeMinCoverRatio;

    const removeCoverSize = Math.max(landingCoverSize, minCoverSize);

    const shouldRemove = coveredSize >= removeCoverSize;

    if (!shouldRemove || group.isWholeTable) {
      return;
    }

    const isGroupEmpty = [...group.tableCells].every((tableCell) =>
      isTableCellEmpty({ tableCell }),
    );

    if (!isGroupEmpty) {
      return;
    }

    removeLastGroup({ editorAPI, dragState, group });
  }
};

/*
 * Creates one table's edge handles and shows them, one below the table and one right of it, while the table or a
 * handle is hovered, or while it holds the selection on touch. Dragging the row handle adds rows past the table's
 * bottom and removes the empty last ones it covers; the column handle does the same with columns, and a "full" table
 * that ends up narrower than its container stays in the "exact" WidthMode. A click adds one row or column. Snapshots
 * are cancelled during a drag, and one is registered when it ends, refocusing the editor. Returns a cleanup function
 * that hides and removes the handles.
 */
export const handleTableEdgeHandles = ({
  configHandle,
  component,
  editorAPI,
  limits,
  editorStore,
}: HandleTableEdgeHandlesParams) => {
  const handleEls = configHandle.createEdgeHandleElements();

  const { row: rowEdgeHandleEl, col: colEdgeHandleEl } = handleEls;

  let dragState: TableEdgeDragState | null = null;

  const rowAnchorController = createAnchoredOverlayController({
    element: rowEdgeHandleEl,
    options: { lightDismiss: false, closeOnEscape: false },
  });

  const colAnchorController = createAnchoredOverlayController({
    element: colEdgeHandleEl,
    options: { lightDismiss: false, closeOnEscape: false },
  });

  const showHandles = (blockComponent: BlockComponent) => {
    const { block, table } = getTableParts({ blockComponent });

    const { getRowAnchorStyle, getColAnchorStyle } = configHandle.getEdgeHandleOptions();

    rowAnchorController.show({ block, table }, (anchorNames) => {
      const style = getRowAnchorStyle(anchorNames);
      return { ...style, position: "absolute" };
    });

    colAnchorController.show({ block, table }, (anchorNames) => {
      const style = getColAnchorStyle(anchorNames);
      return { ...style, position: "absolute" };
    });
  };

  const hideHandles = () => {
    rowAnchorController.hide({});
    colAnchorController.hide({});
  };

  const { getCurrentElement, cleanup: overlayTriggerCleanup } = createOverlayTrigger({
    editorAPI,
    editorStore,
    touchOption: "selection",
    when: (element: EditorElement): element is BlockComponent => element === component,
    overlays: [rowEdgeHandleEl, colEdgeHandleEl],
    getHideDelayMs: () => {
      const { hideDelayMs } = configHandle.getEdgeHandleOptions();

      return hideDelayMs;
    },
    onShow() {
      showHandles(component);
    },
    onHide() {
      hideHandles();
    },
  });

  const unsubscribeSnapshotBeforeAdd = editorAPI.subscribeEditorEvent({
    type: snapshotBeforeAddEventType,
    callback: ({ event }) => {
      if (!dragState || !event.cancelable) {
        return;
      }

      event.preventEvent();
    },
  });

  const abortController = new AbortController();
  const { signal } = abortController;

  for (const axis of ["row", "col"] as const) {
    const handleEl = handleEls[axis];

    const getPointer = (event: PointerEvent) => ({ row: event.clientY, col: event.clientX })[axis];

    handleEl.style.touchAction = "none";

    handleEl.addEventListener(
      "pointerdown",
      (event) => {
        const blockComponent = getCurrentElement();

        if (event.button !== 0 || !blockComponent || !editorAPI.getIsTextAreaEditable()) {
          return;
        }

        event.preventDefault();

        const { table } = getTableParts({ blockComponent });

        dragState = {
          axis,
          table,
          startPointer: getPointer(event),
          startEdgeOffset: getEdgeOffset({ axis, table }),
          hasMoved: false,
          hasChanged: false,
          fullWidthColGroups: null,
        };

        handleEl.setPointerCapture(event.pointerId);
      },
      { signal },
    );

    handleEl.addEventListener(
      "pointermove",
      (event) => {
        if (!dragState || !handleEl.hasPointerCapture(event.pointerId)) {
          return;
        }

        const pointerDelta = getPointer(event) - dragState.startPointer;

        if (Math.abs(pointerDelta) > clickTolerance) {
          dragState.hasMoved = true;
        }

        const pointerOffset = dragState.startEdgeOffset + pointerDelta;

        resolveEdgeDrag({ limits, editorAPI, dragState, pointerOffset });
      },
      { signal },
    );

    handleEl.addEventListener(
      "pointerup",
      () => {
        if (!dragState || dragState.hasMoved || dragState.hasChanged) {
          return;
        }

        const isBelowLimit = canAdd({ limits, axis, table: dragState.table });

        if (!isBelowLimit) {
          return;
        }

        addLast({ dragState });
      },
      { signal },
    );

    handleEl.addEventListener(
      "lostpointercapture",
      () => {
        if (!dragState) {
          return;
        }

        const { hasChanged } = dragState;

        restoreFullWidth({ dragState });

        dragState = null;

        if (!hasChanged) {
          return;
        }

        const snapshotTimeline = editorAPI.getSnapshotTimeline();

        snapshotTimeline.registerSnapshotBoundary();

        editorAPI.focus();
      },
      { signal },
    );
  }

  return () => {
    abortController.abort();
    unsubscribeSnapshotBeforeAdd();
    overlayTriggerCleanup();
    hideHandles();
    rowAnchorController.cleanup();
    colAnchorController.cleanup();
    configHandle.removeEdgeHandleElements();
  };
};
