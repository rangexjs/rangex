import type { BlockComponent, BlockComponentLine, HTMLLayout, List } from "@rangex/core";

export interface GetCodeBlockPartsParams {
  blockComponent: BlockComponent;
}

export interface GetCodeBlockPartsResult {
  line: BlockComponentLine;
  block: BlockComponent;
  pre: HTMLLayout;
  code: HTMLLayout;
  list: List;
}
