import { tableRole, tableRoleSelector } from "@rangex/core";

import { getCommonTableCellFromSelection } from "../GetCommonTable";
import type {
  GetSelectionTableCellParams,
  GetSelectionTableCellResult,
} from "./GetSelectionTableCell-types";

/*
 * Returns the TableCell the selection is in: the focus TableCell of a table's multi-cell selection, which takes
 * priority, or the TableCell both selection boundary points share. Returns null when there's neither.
 */
export const getSelectionTableCell = ({
  editorAPI,
}: GetSelectionTableCellParams): GetSelectionTableCellResult => {
  const { rootEditable } = editorAPI;

  const tables = rootEditable.$$querySelectorAll(tableRoleSelector);

  for (const table of tables) {
    if (table.$$editorRole !== tableRole) {
      throw new Error("Table's type is invalid.");
    }

    if (!table.$$isTableSelectionActive) {
      continue;
    }

    const { $$focusTableCell } = table;

    if (!$$focusTableCell) {
      throw new Error("FocusTableCell can't be null on table with active selection.");
    }

    return $$focusTableCell;
  }

  const tableCell = getCommonTableCellFromSelection({ editorAPI });

  return tableCell;
};
