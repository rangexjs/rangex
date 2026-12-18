import type { BlockComponent } from "@rangex/core";

import type { VideoAttrsShape } from "#components/Video";

import type {
  BlockResize,
  CreateAdapterParams,
  HandleElementContext,
  RegisterElementCallbackFn,
  ValidateDOMAttrsConfigPort,
  ValidateDOMAttrsPublicPort,
} from "../_Utilities";
import type { VideoConfigHandle, VideoPublicHandle } from "./CreateVideoHandle";

export type QuickActionsElementContext = HandleElementContext<VideoPublicHandle>;

export type RegisterQuickActionsElementCallbackFn =
  RegisterElementCallbackFn<QuickActionsElementContext>;

export interface VideoConfigPortProps {
  readonly blockResize: BlockResize;
  readonly captionPlaceholder: string;

  createHandle(component: BlockComponent): VideoConfigHandle;
}

export interface VideoConfigPort
  extends VideoConfigPortProps, ValidateDOMAttrsConfigPort<VideoAttrsShape> {}

export interface VideoPublicPortProps {
  readonly canSwap: boolean;

  registerQuickActionsElement(callback: RegisterQuickActionsElementCallbackFn): void;
}

export interface VideoPublicPort
  extends VideoPublicPortProps, ValidateDOMAttrsPublicPort<VideoAttrsShape> {}

export interface VideoAdapter {
  configPort: VideoConfigPort;
  publicPort: VideoPublicPort;
}

export interface VideoSettings {
  captionPlaceholder?: string;
}

export interface CreateVideoAdapterParams extends CreateAdapterParams<VideoSettings> {}

export interface CreateVideoAdapterResult extends VideoAdapter {}
