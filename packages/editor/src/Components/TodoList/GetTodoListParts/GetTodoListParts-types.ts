import type { BlockComponent, BlockComponentLine, List } from "@rangex/core";

export interface GetTodoListPartsParams {
  blockComponent: BlockComponent;
}

export interface GetTodoListPartsResult {
  line: BlockComponentLine;
  block: BlockComponent;
  list: List;
}
