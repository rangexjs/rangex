import type { TableHeaderColumnReason, TableHeaderColumnState } from "#adapters/Table";
import { assertNever } from "#utilities";

import { getFirstBodyTableCell } from "../../../../_Utilities";
import { resolveReason } from "../ResolveReason";
import type {
  GetFirstHeaderColumnStateParams,
  GetHeaderColumnStateParams,
  GetSelectedHeaderColumnStateParams,
} from "./GetHeaderColumnState-types";

/*
 * The state of the table's first column as a header column. It's the target whatever the selection, so it's only
 * enabled while the selection starts in it.
 */
const getFirstHeaderColumnState = ({
  table,
}: GetFirstHeaderColumnStateParams): TableHeaderColumnState => {
  const firstBodyTableCell = getFirstBodyTableCell({ table });

  if (!firstBodyTableCell) {
    return { disabled: true, reason: "noBodyRows" };
  }

  const firstBodyGridArea = table.$$getTableCellsGridArea({
    type: "explicit",
    tableCells: [firstBodyTableCell],
  });
  const selectionGridArea = table.$$getTableCellsGridArea({ type: "selection" });

  const isInFirstColumn =
    selectionGridArea.gridAreaBounds.startColIndex <= firstBodyGridArea.gridAreaBounds.endColIndex;

  const headerColsValidityState = table.$$checkSetHeaderCols({
    type: "explicit",
    tableCells: [firstBodyTableCell],
  });

  const reason = resolveReason<TableHeaderColumnReason>([
    [headerColsValidityState.canSet, "noBodyRows"],
    [isInFirstColumn, "notFirstColumn"],
  ]);

  const headerColumnState: TableHeaderColumnState = {
    disabled: !(headerColsValidityState.canSet && isInFirstColumn),
    checked: headerColsValidityState.isHeaderCol,
    reason,
  };

  return headerColumnState;
};

/*
 * The state of the columns the selection covers as header columns.
 */
const getSelectedHeaderColumnState = ({
  table,
}: GetSelectedHeaderColumnStateParams): TableHeaderColumnState => {
  const headerColsValidityState = table.$$checkSetHeaderCols({ type: "selection" });

  const reason = resolveReason<TableHeaderColumnReason>([
    [headerColsValidityState.canSet, "noBodyRows"],
  ]);

  const headerColumnState: TableHeaderColumnState = {
    disabled: !headerColsValidityState.canSet,
    checked: headerColsValidityState.isHeaderCol,
    reason,
  };

  return headerColumnState;
};

/*
 * The header column state for the table's header column mode.
 */
export const getHeaderColumnState = ({
  table,
  headerColumnMode,
}: GetHeaderColumnStateParams): TableHeaderColumnState => {
  if (headerColumnMode === "first") {
    const headerColumnState = getFirstHeaderColumnState({ table });

    return headerColumnState;
  }

  if (headerColumnMode === "selected") {
    const headerColumnState = getSelectedHeaderColumnState({ table });

    return headerColumnState;
  }

  return assertNever(headerColumnMode);
};
