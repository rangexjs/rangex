import type { BlockComponent, BlockComponentLine, HTMLLayout } from "@rangex/core";

export interface GetVideoPartsParams {
  blockComponent: BlockComponent;
}

export interface GetVideoPartsResult {
  line: BlockComponentLine;
  block: BlockComponent;
  figure: HTMLLayout;
  video: HTMLLayout;
}
