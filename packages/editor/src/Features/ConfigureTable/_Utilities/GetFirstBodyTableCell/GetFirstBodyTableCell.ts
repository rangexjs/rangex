import type {
  GetFirstBodyTableCellParams,
  GetFirstBodyTableCellResult,
} from "./GetFirstBodyTableCell-types";

/*
 * Returns the top-left cell of the table's tbody, or null when the tbody has no rows.
 */
export const getFirstBodyTableCell = ({
  table,
}: GetFirstBodyTableCellParams): GetFirstBodyTableCellResult => {
  const firstBodyGridRow = table.$$tableGrid.find((gridRow) => gridRow.section === "tbody");

  const firstBodyTableCell = firstBodyGridRow?.cells[0] ?? null;

  return firstBodyTableCell;
};
