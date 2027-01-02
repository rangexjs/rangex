import type { GetTableColRectParams, GetTableColRectResult } from "./GetTableColRect-types";

/**
 * Workaround until Safari fixes getBoundingClientRect on a col:
 * https://bugs.webkit.org/show_bug.cgi?id=338197
 */
export const getTableColRect = ({
  table,
  tableCol,
}: GetTableColRectParams): GetTableColRectResult => {
  const tableColRect = tableCol.getBoundingClientRect();

  if (tableColRect.width > 0) {
    const { left, right } = tableColRect;

    return { left, right };
  }

  const tableColGroup = tableCol.$$parentElement;

  if (!tableColGroup) {
    throw new Error("TableCol must be in a TableColGroup.");
  }

  const { $$tableGrid } = table;

  const colIndex = tableColGroup.$$childNodes.indexOf(tableCol);

  const startGridRow = $$tableGrid.find(({ cells }) => cells[colIndex] !== cells[colIndex - 1]);
  const endGridRow = $$tableGrid.find(({ cells }) => cells[colIndex] !== cells[colIndex + 1]);

  const startTableCell = startGridRow?.cells[colIndex];
  const endTableCell = endGridRow?.cells[colIndex];

  if (!(startTableCell && endTableCell)) {
    throw new Error("Every col must have a TableCell that starts and one that ends in it.");
  }

  const { left } = startTableCell.getBoundingClientRect();
  const { right } = endTableCell.getBoundingClientRect();

  return { left, right };
};
