import type { BlockComponent } from "@rangex/core";

import type { VideoAttrsShape } from "#components/Video";
import type { GetVideoPartsResult } from "#components/Video";

import type {
  BlockResizeConfigPort,
  BlockResizePortAnchorStyleFn,
  BlockResizePortOptions,
  BlockResizePublicPort,
  CreateAdapterParams,
  HandleElementContext,
  MountElementFn,
  QuickActionsRegistryAnchorStyleFn,
  QuickActionsRegistryOptions,
  ValidateDOMAttrsConfigPort,
  ValidateDOMAttrsPublicPort,
} from "../_Utilities";
import type { VideoConfigHandle, VideoPublicHandle } from "./CreateVideoHandle";

export type QuickActionsElementContext = HandleElementContext<VideoPublicHandle>;

export type QuickActionsAnchorName = keyof GetVideoPartsResult;

export type QuickActionsAnchorStyleFn = QuickActionsRegistryAnchorStyleFn<QuickActionsAnchorName>;

export type MountQuickActionsElementFn = MountElementFn<QuickActionsElementContext>;

export type QuickActionsElementOptions = QuickActionsRegistryOptions<QuickActionsAnchorName>;

export type BlockResizeAnchorName = keyof GetVideoPartsResult;

export type BlockResizeAnchorStyleFn = BlockResizePortAnchorStyleFn<BlockResizeAnchorName>;

export type BlockResizeOptions = BlockResizePortOptions<BlockResizeAnchorName>;

export interface VideoConfigPortProps {
  readonly blockResize: BlockResizeConfigPort<BlockResizeAnchorName>;
  readonly captionPlaceholder: string;

  createHandle(component: BlockComponent): VideoConfigHandle;
}

export interface VideoConfigPort
  extends VideoConfigPortProps, ValidateDOMAttrsConfigPort<VideoAttrsShape> {}

export interface VideoPublicPortProps {
  readonly blockResize: BlockResizePublicPort<BlockResizeAnchorName>;
  readonly canSwap: boolean;

  registerQuickActionsElement(
    mount: MountQuickActionsElementFn,
    options?: QuickActionsElementOptions,
  ): void;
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
