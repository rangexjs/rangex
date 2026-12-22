import { assertNever } from "#utilities";

import { createColsDragImage } from "../CreateColsDragImage";
import { createRowsDragImage } from "../CreateRowsDragImage";
import type {
  ApplyDragImageParams,
  SetAxisDragImageParams,
  SetGripDragImageParams,
} from "./SetGripDragImage-types";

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
const setRowsDragImage = ({ dragEvent, table, tableCells }: SetAxisDragImageParams) => {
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
const setColsDragImage = ({ dragEvent, table, tableCells }: SetAxisDragImageParams) => {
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
 * Sets a copy of the rows or columns the given TableCells cover as the grip drag's image.
 */
export const setGripDragImage = ({
  axis,
  dragEvent,
  table,
  tableCells,
}: SetGripDragImageParams) => {
  if (axis === "row") {
    setRowsDragImage({ dragEvent, table, tableCells });

    return;
  }

  if (axis === "col") {
    setColsDragImage({ dragEvent, table, tableCells });

    return;
  }

  assertNever(axis);
};
