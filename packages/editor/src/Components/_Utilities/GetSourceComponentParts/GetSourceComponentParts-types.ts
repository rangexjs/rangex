import type { BlockComponent, BlockComponentLine, HTMLLayout } from "@rangex/core";

export interface GetSourceComponentPartsParams {
  blockComponent: BlockComponent;
  localName: string;
}

export interface GetSourceComponentPartsResult {
  line: BlockComponentLine;
  block: BlockComponent;
  figure: HTMLLayout;
  sourceElement: HTMLLayout;
}
