import type { TableCell } from "@rangex/core";

import { cloneWithComputedStyles, createDragImageWrapper } from "../_Utilities";
import type {
  CreateColsDragImageParams,
  CreateColsDragImageResult,
} from "./CreateColsDragImage-types";

/*
 * Copies the table's columns from `startColIndex` to `endColIndex` into a detached table, inlining every element's
 * computed style, so the copy looks the same outside the editor's styles. A merged TableCell is copied once, into the
 * first row it covers. Returns its off-screen wrapper, which must be attached to the document to be used as a drag image.
 */
export const createColsDragImage = ({
  table,
  startColIndex,
  endColIndex,
}: CreateColsDragImageParams): CreateColsDragImageResult => {
  const tableClone = cloneWithComputedStyles({ source: table, deep: false });

  tableClone.style.setProperty("width", "auto");
  tableClone.style.setProperty("height", "auto");

  const copiedTableCells = new Set<TableCell>();

  let currentTableSection: HTMLElement | null = null;
  let currentTableSectionClone: HTMLElement | null = null;

  for (const { tableRow, cells } of table.$$tableGrid) {
    const tableSection = tableRow.parentElement;

    if (!tableSection) {
      throw new Error("TableRow must be inside a TableSection.");
    }

    if (tableSection !== currentTableSection || !currentTableSectionClone) {
      currentTableSection = tableSection;
      currentTableSectionClone = cloneWithComputedStyles({ source: tableSection, deep: false });

      currentTableSectionClone.style.setProperty("width", "auto");
      currentTableSectionClone.style.setProperty("height", "auto");

      tableClone.append(currentTableSectionClone);
    }

    const tableRowClone = cloneWithComputedStyles({ source: tableRow, deep: false });

    tableRowClone.style.setProperty("width", "auto");

    for (const tableCell of cells.slice(startColIndex, endColIndex + 1)) {
      if (copiedTableCells.has(tableCell)) {
        continue;
      }

      copiedTableCells.add(tableCell);

      const tableCellClone = cloneWithComputedStyles({ source: tableCell, deep: true });

      tableRowClone.append(tableCellClone);
    }

    currentTableSectionClone.append(tableRowClone);
  }

  const wrapper = createDragImageWrapper({ content: tableClone });

  return wrapper;
};
