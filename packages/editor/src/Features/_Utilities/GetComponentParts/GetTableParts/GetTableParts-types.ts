import type { BlockComponent, Table } from "@rangex/core";

export interface GetTablePartsParams {
  blockComponent: BlockComponent;
}

export interface GetTablePartsResult {
  block: BlockComponent;
  table: Table;
}
