import type { CaptionPosition } from "#components/_Utilities";
import type { BindDerivedStateParams, Scheduler, WritableState } from "#utilities";

export type OnSetCaptionEnabledCallbackFn = (captionEnabled: boolean) => void;
export type OnSetCaptionPositionCallbackFn = (captionPosition: CaptionPosition) => void;

export interface CaptionConfigPort {
  bindCaptionEnabled(params: BindDerivedStateParams<boolean>): () => void;
  bindCaptionPosition(params: BindDerivedStateParams<CaptionPosition>): () => void;

  onSetCaptionEnabled(callback: OnSetCaptionEnabledCallbackFn): () => void;
  onSetCaptionPosition(callback: OnSetCaptionPositionCallbackFn): () => void;
}

export interface CaptionPublicPort {
  readonly captionEnabled: WritableState<boolean>;
  readonly captionPosition: WritableState<CaptionPosition>;
}

export interface CaptionPort {
  configPort: CaptionConfigPort;
  publicPort: CaptionPublicPort;
}

export interface CreateCaptionPortParams {
  scheduler: Scheduler;
}

export interface CreateCaptionPortResult extends CaptionPort {}
