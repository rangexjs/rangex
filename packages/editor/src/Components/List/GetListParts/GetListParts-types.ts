import type { BlockComponent, BlockComponentLine, List } from "@rangex/core";

export interface GetListPartsParams {
  blockComponent: BlockComponent;
}

export interface GetListPartsResult {
  line: BlockComponentLine;
  block: BlockComponent;
  list: List;
}
