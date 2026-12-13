import { getLineBlockComponent } from "../../_Utilities";
import { createTable } from "../CreateTable";
import { getTableParts } from "../GetTableParts";
import type { InsertTableParams, InsertTableResult } from "./InsertTable-types";

/*
 * Inserts a table of the given size at the selection, in place of an empty ContentLine, and returns its parts. The size
 * must be within the table's limits (see validateTablePlacement).
 */
export const insertTable = ({
  blockComponentPlacement,
  rows,
  cols,
}: InsertTableParams): InsertTableResult => {
  const tableLine = createTable({ rows, cols });
  const blockComponent = getLineBlockComponent({ blockComponentLine: tableLine });

  blockComponentPlacement.insertBySelection({
    lines: [tableLine],
    shouldReplaceContentLineIfEmpty: true,
  });

  const tableParts = getTableParts({ blockComponent });

  return tableParts;
};
