import { type TableCell, tableCellRole, tableStructureChangeEventType } from "@rangex/core";

import { componentsName } from "#constants";
import {
  createAnchoredOverlayController,
  createOverlayTrigger,
  getClosestBlockComponent,
} from "#engine-links";
import { assertNever, createEmitter } from "#utilities";

import { getComponentTable } from "../../_Utilities";
import type {
  CreateGripAnchorControllersParams,
  CreateGripAnchorControllersResult,
  GetFullAxisBoundsParams,
  GetFullAxisBoundsResult,
  GetGripEdgeCellsParams,
  GetGripEdgeCellsResult,
  GetGripTableCellsParams,
  GetGripTableCellsResult,
  GetTableCellGridPositionParams,
  GetTableCellGridPositionResult,
  GripsInternals,
  HandleGripDragStartParams,
  HandleGripSelectParams,
  HandleSetLockedGripParams,
  HandleStructureChangeParams,
  HandleTableGripsParams,
  HideGripsParams,
  IsGripMoveParams,
  LockGripParams,
  ShowGripParams,
  ShowGripsParams,
  ShowLockedGripParams,
  UnlockGripParams,
} from "./HandleTableGrips-types";
import { setGripDragImage } from "./SetGripDragImage";

/*
 * Creates the grip elements and the anchored overlay controllers that show them.
 */
const createGripAnchorControllers = ({
  configHandle,
  onToggle,
}: CreateGripAnchorControllersParams): CreateGripAnchorControllersResult => {
  const { row: rowGripEl, col: colGripEl } = configHandle.createGripElements();

  const options = { lightDismiss: false, closeOnEscape: false, onToggle };

  const anchorControllers = {
    row: createAnchoredOverlayController({ element: rowGripEl, options }),
    col: createAnchoredOverlayController({ element: colGripEl, options }),
  };

  return anchorControllers;
};

/*
 * Returns the bounds of the full rows or columns the given TableCells cover, extended so they don't cut through a
 * merged TableCell.
 */
const getFullAxisBounds = ({
  table,
  tableCells,
  axis,
}: GetFullAxisBoundsParams): GetFullAxisBoundsResult => {
  if (axis === "row") {
    const { fullRowGridAreaBounds } = table.$$getTableCellsFullRowGridArea({
      type: "explicit",
      tableCells,
    });

    return fullRowGridAreaBounds;
  }

  if (axis === "col") {
    const { fullColGridAreaBounds } = table.$$getTableCellsFullColGridArea({
      type: "explicit",
      tableCells,
    });

    return fullColGridAreaBounds;
  }

  return assertNever(axis);
};

/*
 * Returns the TableCells a grip is anchored between: the first column's TableCells of the full rows the given
 * TableCells cover, or the first row's TableCells of their full columns.
 */
const getGripEdgeCells = ({
  table,
  tableCells,
  axis,
}: GetGripEdgeCellsParams): GetGripEdgeCellsResult => {
  const { startRowIndex, endRowIndex, startColIndex, endColIndex } = getFullAxisBounds({
    table,
    tableCells,
    axis,
  });

  if (axis === "row") {
    const firstCell = table.$$tableGrid[startRowIndex]?.cells[0];
    const lastCell = table.$$tableGrid[endRowIndex]?.cells[0];

    if (!(firstCell && lastCell)) {
      throw new Error("The row block's edge cells must exist.");
    }

    return { firstCell, lastCell };
  }

  if (axis === "col") {
    const firstCell = table.$$tableGrid[0]?.cells[startColIndex];
    const lastCell = table.$$tableGrid[0]?.cells[endColIndex];

    if (!(firstCell && lastCell)) {
      throw new Error("The column block's edge cells must exist.");
    }

    return { firstCell, lastCell };
  }

  return assertNever(axis);
};

const showGrip = ({
  configHandle,
  component,
  anchorControllers,
  shownEdgeCells,
  axis,
  table,
  edgeCells,
}: ShowGripParams) => {
  const { firstCell, lastCell } = edgeCells;

  const anchors = { block: component, table, firstCell, lastCell };

  const { getRowAnchorStyle, getColAnchorStyle } = configHandle.getGripOptions();

  const getAnchorStyle = { row: getRowAnchorStyle, col: getColAnchorStyle }[axis];

  anchorControllers[axis].show(anchors, (anchorNames) => {
    const style = getAnchorStyle(anchorNames);
    return { ...style, position: "absolute" };
  });

  shownEdgeCells[axis] = edgeCells;
};

const hideGrips = ({ anchorControllers, shownEdgeCells }: HideGripsParams) => {
  anchorControllers.row.hide({});
  anchorControllers.col.hide({});

  shownEdgeCells.row = null;
  shownEdgeCells.col = null;
};

/*
 * Returns whether the axis' open grip moves from its current edge cells to other ones.
 */
const isGripMove = ({
  anchorControllers,
  axis,
  currentEdgeCells,
  nextEdgeCells,
}: IsGripMoveParams) => {
  const { isOpen } = anchorControllers[axis];

  if (!(isOpen && currentEdgeCells)) {
    return false;
  }

  const isMove =
    currentEdgeCells.firstCell !== nextEdgeCells.firstCell ||
    currentEdgeCells.lastCell !== nextEdgeCells.lastCell;

  return isMove;
};

/*
 * Shows the grips for the given TableCell's rows and columns, and notifies the handle of each open grip that moves to
 * other rows or columns.
 */
const showGrips = ({
  configHandle,
  component,
  anchorControllers,
  shownEdgeCells,
  tableCell,
}: ShowGripsParams) => {
  const table = getComponentTable({ component });

  const tableCells = [tableCell];

  const rowEdgeCells = getGripEdgeCells({ table, tableCells, axis: "row" });
  const colEdgeCells = getGripEdgeCells({ table, tableCells, axis: "col" });

  const isRowMove = isGripMove({
    anchorControllers,
    axis: "row",
    currentEdgeCells: shownEdgeCells.row,
    nextEdgeCells: rowEdgeCells,
  });

  const isColMove = isGripMove({
    anchorControllers,
    axis: "col",
    currentEdgeCells: shownEdgeCells.col,
    nextEdgeCells: colEdgeCells,
  });

  hideGrips({ anchorControllers, shownEdgeCells });

  showGrip({
    configHandle,
    component,
    anchorControllers,
    shownEdgeCells,
    axis: "row",
    table,
    edgeCells: rowEdgeCells,
  });

  showGrip({
    configHandle,
    component,
    anchorControllers,
    shownEdgeCells,
    axis: "col",
    table,
    edgeCells: colEdgeCells,
  });

  if (isRowMove) {
    configHandle.notifyGripMove({ axis: "row" });
  }

  if (isColMove) {
    configHandle.notifyGripMove({ axis: "col" });
  }
};

/*
 * Shows the locked grip for its TableCell's rows or columns and hides the other one.
 */
const showLockedGrip = ({
  configHandle,
  component,
  anchorControllers,
  shownEdgeCells,
  lock,
}: ShowLockedGripParams) => {
  const { axis, tableCell } = lock;

  const table = getComponentTable({ component });

  const edgeCells = getGripEdgeCells({ table, tableCells: [tableCell], axis });

  const otherAxis = ({ row: "col", col: "row" } as const)[axis];

  anchorControllers[otherAxis].hide({});

  shownEdgeCells[otherAxis] = null;

  showGrip({ configHandle, component, anchorControllers, shownEdgeCells, axis, table, edgeCells });
};

const unlockGrip = ({
  configHandle,
  component,
  anchorControllers,
  lockedGripChangeEmitter,
  internals,
  currentTableCell,
}: UnlockGripParams) => {
  if (internals.lock === null) {
    return;
  }

  internals.lock = null;
  lockedGripChangeEmitter.emit();

  if (!currentTableCell?.isConnected) {
    hideGrips({ anchorControllers, shownEdgeCells: internals.shownEdgeCells });

    return;
  }

  showGrips({
    configHandle,
    component,
    anchorControllers,
    shownEdgeCells: internals.shownEdgeCells,
    tableCell: currentTableCell,
  });
};

/*
 * Returns the indexes of the grid row and column the given TableCell starts at.
 */
const getTableCellGridPosition = ({
  table,
  tableCell,
}: GetTableCellGridPositionParams): GetTableCellGridPositionResult => {
  const { gridAreaBounds } = table.$$getTableCellsGridArea({
    type: "explicit",
    tableCells: [tableCell],
  });

  const gridPosition = {
    rowIndex: gridAreaBounds.startRowIndex,
    colIndex: gridAreaBounds.startColIndex,
  };

  return gridPosition;
};

const lockGrip = ({
  configHandle,
  component,
  anchorControllers,
  lockedGripChangeEmitter,
  internals,
  axis,
  currentTableCell,
}: LockGripParams) => {
  if (!currentTableCell) {
    return;
  }

  const table = getComponentTable({ component });

  const { rowIndex, colIndex } = getTableCellGridPosition({ table, tableCell: currentTableCell });

  const lock = { axis, tableCell: currentTableCell, rowIndex, colIndex };

  internals.lock = lock;
  lockedGripChangeEmitter.emit();

  showLockedGrip({
    configHandle,
    component,
    anchorControllers,
    shownEdgeCells: internals.shownEdgeCells,
    lock,
  });
};

/*
 * Returns the TableCells a grip acts on: the given TableCell, or every selected TableCell when that one is selected.
 */
const getGripTableCells = ({
  component,
  tableCell,
}: GetGripTableCellsParams): GetGripTableCellsResult => {
  if (!tableCell) {
    return [];
  }

  const table = getComponentTable({ component });

  const selectedTableCells = table.$$tableCells.filter((cell) => cell.$$isInMultiSelection);

  const gripTableCells = selectedTableCells.includes(tableCell) ? selectedTableCells : [tableCell];

  return gripTableCells;
};

/*
 * Re-shows the grips after the table's structure changes. A locked grip keeps its TableCell and updates its grid
 * position, takes the TableCell at that position when its TableCell was replaced, and unlocks when none is there.
 */
const handleStructureChange = ({
  configHandle,
  component,
  anchorControllers,
  lockedGripChangeEmitter,
  internals,
  tables,
  currentTableCell,
}: HandleStructureChangeParams) => {
  const table = getComponentTable({ component });

  if (!tables.has(table)) {
    return;
  }

  const { lock, shownEdgeCells } = internals;

  if (!lock) {
    if (!currentTableCell?.isConnected) {
      hideGrips({ anchorControllers, shownEdgeCells });

      return;
    }

    showGrips({
      configHandle,
      component,
      anchorControllers,
      shownEdgeCells,
      tableCell: currentTableCell,
    });

    return;
  }

  if (lock.tableCell.isConnected) {
    const { rowIndex, colIndex } = getTableCellGridPosition({ table, tableCell: lock.tableCell });

    const nextLock = { ...lock, rowIndex, colIndex };

    internals.lock = nextLock;

    showLockedGrip({ configHandle, component, anchorControllers, shownEdgeCells, lock: nextLock });

    return;
  }

  const positionTableCell = table.$$tableGrid[lock.rowIndex]?.cells[lock.colIndex];

  if (!positionTableCell) {
    unlockGrip({
      configHandle,
      component,
      anchorControllers,
      lockedGripChangeEmitter,
      internals,
      currentTableCell,
    });

    return;
  }

  const nextLock = { ...lock, tableCell: positionTableCell };

  internals.lock = nextLock;

  showLockedGrip({ configHandle, component, anchorControllers, shownEdgeCells, lock: nextLock });
};

/*
 * Selects the full rows or columns the grip acts on. Skipped while the other grip is locked.
 */
const handleGripSelect = ({ component, lock, axis, currentTableCell }: HandleGripSelectParams) => {
  if (lock && lock.axis !== axis) {
    return;
  }

  const tableCell = lock ? lock.tableCell : currentTableCell;

  const tableCells = getGripTableCells({ component, tableCell });

  if (!tableCells.length) {
    return;
  }

  const table = getComponentTable({ component });

  const { startRowIndex, endRowIndex, startColIndex, endColIndex } = getFullAxisBounds({
    table,
    tableCells,
    axis,
  });

  const anchorTableCell = table.$$tableGrid[startRowIndex]?.cells[startColIndex];
  const focusTableCell = table.$$tableGrid[endRowIndex]?.cells[endColIndex];

  if (!(anchorTableCell && focusTableCell)) {
    throw new Error("The selected area's corner cells must exist.");
  }

  table.$$setTableSelection({ anchorTableCell, focusTableCell });
};

const handleSetLockedGrip = ({
  configHandle,
  component,
  anchorControllers,
  lockedGripChangeEmitter,
  internals,
  lockedGrip,
  currentTableCell,
}: HandleSetLockedGripParams) => {
  if (lockedGrip === null) {
    unlockGrip({
      configHandle,
      component,
      anchorControllers,
      lockedGripChangeEmitter,
      internals,
      currentTableCell,
    });

    return;
  }

  lockGrip({
    configHandle,
    component,
    anchorControllers,
    lockedGripChangeEmitter,
    internals,
    axis: lockedGrip,
    currentTableCell,
  });
};

const handleGripDragStart = ({
  component,
  lock,
  axis,
  dragEvent,
  currentTableCell,
}: HandleGripDragStartParams) => {
  const tableCell = lock ? lock.tableCell : currentTableCell;

  const tableCells = getGripTableCells({ component, tableCell });

  if (!tableCells.length) {
    return;
  }

  const table = getComponentTable({ component });

  setGripDragImage({ axis, dragEvent, table, tableCells });

  if (axis === "row") {
    table.$$startRowsDrag({ dragEvent, tableCells, tableCellTagMode: "section" });

    return;
  }

  if (axis === "col") {
    table.$$startColsDrag({ dragEvent, tableCells });

    return;
  }

  assertNever(axis);
};

/*
 * Creates one table's grips and shows them for its hovered TableCell, or for the TableCell of the selection on touch:
 * a row grip left of its rows and a column grip above its columns. Each grip spans the rows or columns that would move
 * together, so it never cuts through a merged TableCell. A grip acts on its TableCell's rows or columns, or on every
 * row or column the selection covers when the TableCell is selected: clicking it selects them, dragging it hands them
 * to the engine, which moves them, and refocuses the editor when it ends. While the UI locks a grip, it stays on the
 * TableCell it was locked on instead of following the pointer, and the other grip hides. Binds the handle's gripsOpen
 * and lockedGrip, and notifies the handle when an open grip moves to other rows or columns. Returns a cleanup function
 * that hides and removes the grips.
 */
export const handleTableGrips = ({
  configHandle,
  component,
  editorAPI,
  editorStore,
}: HandleTableGripsParams) => {
  const gripsToggleEmitter = createEmitter<() => void>();
  const lockedGripChangeEmitter = createEmitter<() => void>();

  const anchorControllers = createGripAnchorControllers({
    configHandle,
    onToggle: () => {
      gripsToggleEmitter.emit();
    },
  });

  const rowGripEl = anchorControllers.row.element;
  const colGripEl = anchorControllers.col.element;

  const gripsOpenCleanup = configHandle.bindGripsOpen({
    compute: () => anchorControllers.row.isOpen || anchorControllers.col.isOpen,
    sources: [gripsToggleEmitter],
  });

  const internals: GripsInternals = {
    lock: null,
    shownEdgeCells: { row: null, col: null },
  };

  const lockedGripCleanup = configHandle.bindLockedGrip({
    compute: () => {
      const { lock } = internals;

      const lockedGrip = lock ? lock.axis : null;

      return lockedGrip;
    },
    sources: [lockedGripChangeEmitter],
  });

  const { getCurrentElement, cleanup: overlayTriggerCleanup } = createOverlayTrigger({
    editorAPI,
    editorStore,
    touchOption: "selection",
    when: (element): element is TableCell => {
      if (element.$$editorRole !== tableCellRole) {
        return false;
      }

      const closestComponent = getClosestBlockComponent({
        fromNode: element,
        components: [componentsName.table],
      });

      return closestComponent === component;
    },
    overlays: [rowGripEl, colGripEl],
    getHideDelayMs: () => {
      const { hideDelayMs } = configHandle.getGripOptions();

      return hideDelayMs;
    },
    onShow({ element }) {
      if (internals.lock) {
        return;
      }

      showGrips({
        configHandle,
        component,
        anchorControllers,
        shownEdgeCells: internals.shownEdgeCells,
        tableCell: element,
      });
    },
    onHide() {
      if (internals.lock) {
        return;
      }

      hideGrips({ anchorControllers, shownEdgeCells: internals.shownEdgeCells });
    },
  });

  const unsubscribeTableStructure = editorAPI.subscribeEditorEvent({
    type: tableStructureChangeEventType,
    callback: ({ tables }) => {
      handleStructureChange({
        configHandle,
        component,
        anchorControllers,
        lockedGripChangeEmitter,
        internals,
        tables,
        currentTableCell: getCurrentElement(),
      });
    },
  });

  const unsubscribeGripSelect = configHandle.onGripSelect(({ axis }) => {
    handleGripSelect({
      component,
      lock: internals.lock,
      axis,
      currentTableCell: getCurrentElement(),
    });
  });

  const unsubscribeSetLockedGrip = configHandle.onSetLockedGrip((lockedGrip) => {
    handleSetLockedGrip({
      configHandle,
      component,
      anchorControllers,
      lockedGripChangeEmitter,
      internals,
      lockedGrip,
      currentTableCell: getCurrentElement(),
    });
  });

  const unsubscribeGripDragStart = configHandle.onGripDragStart(({ axis, dragEvent }) => {
    handleGripDragStart({
      component,
      lock: internals.lock,
      axis,
      dragEvent,
      currentTableCell: getCurrentElement(),
    });
  });

  const abortController = new AbortController();
  const { signal } = abortController;

  for (const gripEl of [rowGripEl, colGripEl]) {
    gripEl.addEventListener(
      "dragend",
      () => {
        editorAPI.focus();
      },
      { signal },
    );
  }

  return () => {
    abortController.abort();
    unsubscribeGripDragStart();
    unsubscribeSetLockedGrip();
    unsubscribeGripSelect();
    unsubscribeTableStructure();
    overlayTriggerCleanup();
    hideGrips({ anchorControllers, shownEdgeCells: internals.shownEdgeCells });
    lockedGripCleanup();
    gripsOpenCleanup();
    anchorControllers.row.cleanup();
    anchorControllers.col.cleanup();
    configHandle.removeGripElements();
  };
};
