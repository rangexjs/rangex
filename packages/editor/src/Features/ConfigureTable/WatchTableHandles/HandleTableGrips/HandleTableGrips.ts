import { type TableCell, tableCellRole, tableStructureChangeEventType } from "@rangex/core";

import { componentsName } from "#constants";
import {
  createAnchoredOverlayController,
  createHoverOverlayTrigger,
  getClosestBlockComponent,
} from "#engine-links";
import { assertNever, createEmitter } from "#utilities";

import { createColsDragImage } from "./CreateColsDragImage";
import { createRowsDragImage } from "./CreateRowsDragImage";
import type {
  ApplyDragImageParams,
  GetGripEdgeCellsParams,
  GetGripEdgeCellsResult,
  HandleTableGripsParams,
  SetDragImageParams,
} from "./HandleTableGrips-types";

const gripHideDelayMs = 300;

const getRowGripEdgeCells = ({
  table,
  tableCell,
}: GetGripEdgeCellsParams): GetGripEdgeCellsResult => {
  const { fullRowGridAreaBounds } = table.$$getTableCellsFullRowGridArea({
    type: "explicit",
    tableCells: [tableCell],
  });

  const { startRowIndex, endRowIndex } = fullRowGridAreaBounds;

  const firstCell = table.$$tableGrid[startRowIndex]?.cells[0];
  const lastCell = table.$$tableGrid[endRowIndex]?.cells[0];

  if (!(firstCell && lastCell)) {
    throw new Error("The row block's edge cells must exist.");
  }

  return { firstCell, lastCell };
};

const getColGripEdgeCells = ({
  table,
  tableCell,
}: GetGripEdgeCellsParams): GetGripEdgeCellsResult => {
  const { fullColGridAreaBounds } = table.$$getTableCellsFullColGridArea({
    type: "explicit",
    tableCells: [tableCell],
  });

  const { startColIndex, endColIndex } = fullColGridAreaBounds;

  const firstCell = table.$$tableGrid[0]?.cells[startColIndex];
  const lastCell = table.$$tableGrid[0]?.cells[endColIndex];

  if (!(firstCell && lastCell)) {
    throw new Error("The column block's edge cells must exist.");
  }

  return { firstCell, lastCell };
};

/*
 * The drag image only has to be in the document while the browser takes the image at the end of dragstart, so it's
 * removed right after.
 */
const applyDragImage = ({ dataTransfer, dragImage, offsetX, offsetY }: ApplyDragImageParams) => {
  document.body.append(dragImage);

  dataTransfer.setDragImage(dragImage, offsetX, offsetY);

  setTimeout(() => {
    dragImage.remove();
  });
};

/*
 * Uses a copy of the moved rows as the drag image: a TableRow can't be one.
 */
const setRowsDragImage = ({ dragEvent, table, tableCells }: SetDragImageParams) => {
  const { dataTransfer } = dragEvent;

  if (!dataTransfer) {
    return;
  }

  const { fullRowGridAreaBounds } = table.$$getTableCellsFullRowGridArea({
    type: "explicit",
    tableCells,
  });

  const { startRowIndex, endRowIndex } = fullRowGridAreaBounds;

  const firstTableRow = table.$$tableGrid[startRowIndex]?.tableRow;

  if (!firstTableRow) {
    throw new Error("The row block's first TableRow must exist.");
  }

  const rowRect = firstTableRow.getBoundingClientRect();

  const dragImage = createRowsDragImage({ table, startRowIndex, endRowIndex });

  applyDragImage({
    dataTransfer,
    dragImage,
    offsetX: dragEvent.clientX - rowRect.left,
    offsetY: dragEvent.clientY - rowRect.top,
  });
};

/*
 * Uses a copy of the moved columns as the drag image: a column has no element of its own.
 */
const setColsDragImage = ({ dragEvent, table, tableCells }: SetDragImageParams) => {
  const { dataTransfer } = dragEvent;

  if (!dataTransfer) {
    return;
  }

  const { fullColGridAreaBounds } = table.$$getTableCellsFullColGridArea({
    type: "explicit",
    tableCells,
  });

  const { startColIndex, endColIndex } = fullColGridAreaBounds;

  const firstTableCell = table.$$tableGrid[0]?.cells[startColIndex];

  if (!firstTableCell) {
    throw new Error("The column block's first TableCell must exist.");
  }

  const cellRect = firstTableCell.getBoundingClientRect();

  const dragImage = createColsDragImage({ table, startColIndex, endColIndex });

  applyDragImage({
    dataTransfer,
    dragImage,
    offsetX: dragEvent.clientX - cellRect.left,
    offsetY: dragEvent.clientY - cellRect.top,
  });
};

/*
 * Creates one table's grips and shows them for its hovered TableCell: a row grip left of its rows and a column grip
 * above its columns. Each grip spans the rows or columns that would move together, so it never cuts through a merged
 * TableCell. Dragging a grip hands the drag to the engine, which moves those rows or columns, and refocuses the editor
 * when it ends. Binds the handle's gripsOpen to them. Returns a cleanup function that hides and removes the grips.
 */
export const handleTableGrips = ({
  configHandle,
  component,
  editorAPI,
}: HandleTableGripsParams) => {
  const { row: rowGripEl, col: colGripEl } = configHandle.createGripElements();

  const gripsToggleEmitter = createEmitter<() => void>();

  const rowAnchorController = createAnchoredOverlayController({
    element: rowGripEl,
    options: {
      lightDismiss: false,
      closeOnEscape: false,
      onToggle: () => {
        gripsToggleEmitter.emit();
      },
    },
  });

  const gripsOpenCleanup = configHandle.bindGripsOpen({
    compute: () => rowAnchorController.isOpen,
    sources: [gripsToggleEmitter],
  });

  const colAnchorController = createAnchoredOverlayController({
    element: colGripEl,
    options: { lightDismiss: false, closeOnEscape: false },
  });

  const showGrips = (tableCell: TableCell) => {
    const table = tableCell.$$table;

    if (!table) {
      throw new Error("TableCell must be inside a Table.");
    }

    const rowEdgeCells = getRowGripEdgeCells({ table, tableCell });
    const colEdgeCells = getColGripEdgeCells({ table, tableCell });

    const rowAnchors = {
      block: component,
      firstCell: rowEdgeCells.firstCell,
      lastCell: rowEdgeCells.lastCell,
    };

    const colAnchors = {
      block: component,
      firstCell: colEdgeCells.firstCell,
      lastCell: colEdgeCells.lastCell,
    };

    // The row grip sits left of the rows, centered on them, but stays at the block's left edge when the table overflows
    // it; the UI sets its gap
    rowAnchorController.show(rowAnchors, (anchorNames) => ({
      "position-anchor": anchorNames.block,
      position: "absolute",
      top: `anchor(${anchorNames.firstCell} top)`,
      bottom: `anchor(${anchorNames.lastCell} bottom)`,
      right: `min(anchor(${anchorNames.firstCell} left), anchor(${anchorNames.block} left))`,
      "align-self": "center",
    }));

    // The column grip sits above the columns, centered on them, but stays within the block's edges when the table
    // overflows it; the UI sets its gap
    colAnchorController.show(colAnchors, (anchorNames) => ({
      "position-anchor": anchorNames.block,
      position: "absolute",
      top: `anchor(${anchorNames.firstCell} top)`,
      left: `max(anchor(${anchorNames.firstCell} left), anchor(${anchorNames.block} left))`,
      right: `max(anchor(${anchorNames.lastCell} right), anchor(${anchorNames.block} right))`,
      "justify-self": "center",
    }));
  };

  const hideGrips = () => {
    rowAnchorController.hide({});
    colAnchorController.hide({});
  };

  const { getCurrentElement, cleanup: hoverOverlayTriggerCleanup } = createHoverOverlayTrigger({
    editorAPI,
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
    getHideDelayMs: () => gripHideDelayMs,
    onShow({ element }) {
      hideGrips();
      showGrips(element);
    },
    onClose() {
      hideGrips();
    },
  });

  const unsubscribeTableStructure = editorAPI.subscribeEditorEvent({
    type: tableStructureChangeEventType,
    callback: ({ tables }) => {
      const tableCell = getCurrentElement();

      if (!tableCell) {
        return;
      }

      if (!tableCell.isConnected) {
        hideGrips();

        return;
      }

      const { $$table: table } = tableCell;

      if (!(table && tables.has(table))) {
        return;
      }

      showGrips(tableCell);
    },
  });

  const unsubscribeGripDragStart = configHandle.onGripDragStart(({ axis, dragEvent }) => {
    const tableCell = getCurrentElement();

    if (!tableCell) {
      return;
    }

    const { $$table: table } = tableCell;

    if (!table) {
      return;
    }

    const selectedCells = table.$$tableCells.filter((tableCell) => tableCell.$$isInMultiSelection);

    const draggableCells = selectedCells.includes(tableCell) ? selectedCells : [tableCell];

    if (axis === "row") {
      setRowsDragImage({ dragEvent, table, tableCells: draggableCells });

      table.$$startRowsDrag({ dragEvent, tableCells: draggableCells, tableCellTagMode: "section" });

      return;
    }

    if (axis === "col") {
      setColsDragImage({ dragEvent, table, tableCells: draggableCells });

      table.$$startColsDrag({ dragEvent, tableCells: draggableCells });

      return;
    }

    assertNever(axis);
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
    unsubscribeTableStructure();
    hoverOverlayTriggerCleanup();
    hideGrips();
    gripsOpenCleanup();
    rowAnchorController.cleanup();
    colAnchorController.cleanup();
    configHandle.removeGripElements();
  };
};
