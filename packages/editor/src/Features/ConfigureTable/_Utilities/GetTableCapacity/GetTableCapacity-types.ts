import type { Table, TableCell } from "@rangex/core";

import type { TableLimits } from "#components/Table";

export interface GetTableCapacityParams {
  table: Table;
  tableCell: TableCell | null;
  limits: TableLimits;
}

export interface TableCapacity {
  canAddRow: boolean;
  canAddCol: boolean;
  canSplitHorizontally: boolean;
  canSplitVertically: boolean;
}

export type GetTableCapacityResult = TableCapacity;
