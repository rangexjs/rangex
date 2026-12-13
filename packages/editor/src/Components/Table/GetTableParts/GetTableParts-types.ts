import type { BlockComponent, BlockComponentLine, Table } from "@rangex/core";

export interface GetTablePartsParams {
  blockComponent: BlockComponent;
}

export interface GetTablePartsResult {
  line: BlockComponentLine;
  block: BlockComponent;
  table: Table;
}
