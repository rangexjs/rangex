import type { BlockComponent, BlockComponentLine, HTMLLayout, NestedEditable } from "@rangex/core";

export interface GetBlockQuotePartsParams {
  blockComponent: BlockComponent;
}

export interface GetBlockQuotePartsResult {
  line: BlockComponentLine;
  block: BlockComponent;
  blockquote: HTMLLayout;
  nestedEditable: NestedEditable;
}
