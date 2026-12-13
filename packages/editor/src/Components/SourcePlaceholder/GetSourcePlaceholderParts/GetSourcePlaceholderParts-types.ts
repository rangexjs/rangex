import type { BlockComponent, BlockComponentLine, DetachedContext } from "@rangex/core";

export interface GetSourcePlaceholderPartsParams {
  blockComponent: BlockComponent;
}

export interface GetSourcePlaceholderPartsResult {
  line: BlockComponentLine;
  block: BlockComponent;
  detachedContext: DetachedContext;
}
