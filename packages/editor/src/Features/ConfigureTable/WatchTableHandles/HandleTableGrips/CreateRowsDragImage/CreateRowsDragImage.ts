import { cloneWithComputedStyles, createDragImageWrapper } from "../_Utilities";
import type {
  CreateRowsDragImageParams,
  CreateRowsDragImageResult,
} from "./CreateRowsDragImage-types";

/*
 * Copies the table's rows from `startRowIndex` to `endRowIndex` into a detached table, inlining every element's computed
 * style, so the copy looks the same outside the editor's styles. Returns its off-screen wrapper, which must be attached
 * to the document to be used as a drag image.
 */
export const createRowsDragImage = ({
  table,
  startRowIndex,
  endRowIndex,
}: CreateRowsDragImageParams): CreateRowsDragImageResult => {
  const tableRows = table.$$tableGrid
    .slice(startRowIndex, endRowIndex + 1)
    .map(({ tableRow }) => tableRow);

  const [firstTableRow] = tableRows;
  const tableSection = firstTableRow?.parentElement;

  if (!(firstTableRow && tableSection)) {
    throw new Error("The rows' TableSection must exist.");
  }

  const tableClone = cloneWithComputedStyles({ source: table, deep: false });
  const tableSectionClone = cloneWithComputedStyles({ source: tableSection, deep: false });

  tableClone.style.setProperty("height", "auto");
  tableSectionClone.style.setProperty("height", "auto");

  for (const tableRow of tableRows) {
    const tableRowClone = cloneWithComputedStyles({ source: tableRow, deep: true });

    tableSectionClone.append(tableRowClone);
  }

  tableClone.append(tableSectionClone);

  const wrapper = createDragImageWrapper({ content: tableClone });

  return wrapper;
};
