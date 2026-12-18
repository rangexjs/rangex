import type { BindDerivedStateParams, Scheduler, WritableState } from "#utilities";

export type BlockAlignValue = "left" | "center" | "right";

export type OnSetAlignCallbackFn = (align: BlockAlignValue) => void;

export interface BlockAlignConfigPort {
  bindAlign(params: BindDerivedStateParams<BlockAlignValue>): () => void;

  onSetAlign(callback: OnSetAlignCallbackFn): () => void;
}

export interface BlockAlignPublicPort {
  readonly align: WritableState<BlockAlignValue>;
}

export interface BlockAlignPort {
  configPort: BlockAlignConfigPort;
  publicPort: BlockAlignPublicPort;
}

export interface CreateBlockAlignPortParams {
  scheduler: Scheduler;
}

export interface CreateBlockAlignPortResult extends BlockAlignPort {}
