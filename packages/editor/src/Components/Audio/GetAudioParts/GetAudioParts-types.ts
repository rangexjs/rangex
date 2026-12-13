import type { BlockComponent, BlockComponentLine, HTMLLayout } from "@rangex/core";

export interface GetAudioPartsParams {
  blockComponent: BlockComponent;
}

export interface GetAudioPartsResult {
  line: BlockComponentLine;
  block: BlockComponent;
  figure: HTMLLayout;
  audio: HTMLLayout;
}
