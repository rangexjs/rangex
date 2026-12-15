import type { BindDerivedStateParams, Scheduler, WritableState } from "#utilities";

export type BlockAlignValue = "left" | "center" | "right";

export type OnSetAlignCallbackFn = (align: BlockAlignValue) => void;

export interface BlockAlignConfigPortNext {
  bindAlign(params: BindDerivedStateParams<BlockAlignValue>): () => void;

  onSetAlign(callback: OnSetAlignCallbackFn): () => void;
}

export interface BlockAlignPublicPortNext {
  readonly align: WritableState<BlockAlignValue>;
}

export interface BlockAlignPortNext {
  configPort: BlockAlignConfigPortNext;
  publicPort: BlockAlignPublicPortNext;
}

export interface CreateBlockAlignPortNextParams {
  scheduler: Scheduler;
}

export interface CreateBlockAlignPortNextResult extends BlockAlignPortNext {}
