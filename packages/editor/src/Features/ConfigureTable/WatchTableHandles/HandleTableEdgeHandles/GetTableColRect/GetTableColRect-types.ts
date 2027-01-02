import type { Table, TableCol } from "@rangex/core";

export interface GetTableColRectParams {
  table: Table;
  tableCol: TableCol;
}

export interface TableColRect {
  left: number;
  right: number;
}

export type GetTableColRectResult = TableColRect;
