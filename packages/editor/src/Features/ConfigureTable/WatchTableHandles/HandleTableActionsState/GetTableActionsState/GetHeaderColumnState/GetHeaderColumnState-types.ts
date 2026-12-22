import type { Table } from "@rangex/core";

import type { TableHeaderColumnMode } from "#adapters/Table";

export interface GetFirstHeaderColumnStateParams {
  table: Table;
}

export interface GetSelectedHeaderColumnStateParams {
  table: Table;
}

export interface GetHeaderColumnStateParams {
  table: Table;
  headerColumnMode: TableHeaderColumnMode;
}
