import type { BlockComponent, BlockComponentLine, HTMLLayout } from "@rangex/core";

export interface GetImagePartsParams {
  blockComponent: BlockComponent;
}

export interface GetImagePartsResult {
  line: BlockComponentLine;
  block: BlockComponent;
  figure: HTMLLayout;
  img: HTMLLayout;
}
