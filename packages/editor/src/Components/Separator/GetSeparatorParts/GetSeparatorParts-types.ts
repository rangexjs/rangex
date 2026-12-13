import type { BlockComponent, BlockComponentLine, HTMLLayout } from "@rangex/core";

export interface GetSeparatorPartsParams {
  blockComponent: BlockComponent;
}

export interface GetSeparatorPartsResult {
  line: BlockComponentLine;
  block: BlockComponent;
  hr: HTMLLayout;
}
