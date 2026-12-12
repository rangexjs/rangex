import type { BlockComponent, BlockComponentLine, HTMLLayout } from "@rangex/core";

export interface GetEmbedPartsParams {
  blockComponent: BlockComponent;
}

export interface GetEmbedPartsResult {
  line: BlockComponentLine;
  block: BlockComponent;
  figure: HTMLLayout;
  iframe: HTMLLayout;
}
