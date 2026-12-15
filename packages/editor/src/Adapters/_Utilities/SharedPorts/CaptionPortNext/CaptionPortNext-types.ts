import type { CaptionPosition } from "#components/_Utilities";
import type { BindDerivedStateParams, Scheduler, WritableState } from "#utilities";

export type OnSetCaptionEnabledCallbackFn = (captionEnabled: boolean) => void;
export type OnSetCaptionPositionCallbackFn = (captionPosition: CaptionPosition) => void;

export interface CaptionConfigPortNext {
  bindCaptionEnabled(params: BindDerivedStateParams<boolean>): () => void;
  bindCaptionPosition(params: BindDerivedStateParams<CaptionPosition>): () => void;

  onSetCaptionEnabled(callback: OnSetCaptionEnabledCallbackFn): () => void;
  onSetCaptionPosition(callback: OnSetCaptionPositionCallbackFn): () => void;
}

export interface CaptionPublicPortNext {
  readonly captionEnabled: WritableState<boolean>;
  readonly captionPosition: WritableState<CaptionPosition>;
}

export interface CaptionPortNext {
  configPort: CaptionConfigPortNext;
  publicPort: CaptionPublicPortNext;
}

export interface CreateCaptionPortNextParams {
  scheduler: Scheduler;
}

export interface CreateCaptionPortNextResult extends CaptionPortNext {}
