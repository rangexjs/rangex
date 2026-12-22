import type { BlockComponent } from "@rangex/core";

import type {
  GetVideoPartsResult,
  VideoAttrs,
  VideoAttrsPatch,
  VideoParamsMismatches,
} from "#components/Video";
import type { FileId } from "#storage";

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
} from "../_Utilities";
import type { VideoConfigHandle, VideoPublicHandle } from "./CreateVideoHandle";

export interface VideoPlacementOption {
  attrs: VideoAttrs;
  fileId: FileId;
}

export interface ValidateParams extends VideoPlacementOption {}

export interface ValidatePartialParams {
  attrs?: VideoAttrsPatch;
  fileId?: FileId;
}

export type ValidateResult = VideoParamsMismatches | null;

export type ValidateProviderFn = (params: ValidateParams) => ValidateResult;
export type ValidatePartialProviderFn = (params: ValidatePartialParams) => ValidateResult;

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

  registerValidate(provider: ValidateProviderFn): void;
  registerValidatePartial(provider: ValidatePartialProviderFn): void;

  createHandle(component: BlockComponent): VideoConfigHandle;
}

export interface VideoConfigPort extends VideoConfigPortProps {}

export interface VideoPublicPortProps {
  readonly blockResize: BlockResizePublicPort<BlockResizeAnchorName>;
  readonly canSwap: boolean;

  validate(params: ValidateParams): ValidateResult;
  validatePartial(params: ValidatePartialParams): ValidateResult;

  registerQuickActionsElement(
    mount: MountQuickActionsElementFn,
    options?: QuickActionsElementOptions,
  ): void;
}

export interface VideoPublicPort extends VideoPublicPortProps {}

export interface VideoAdapter {
  configPort: VideoConfigPort;
  publicPort: VideoPublicPort;
}

export interface VideoSettings {
  captionPlaceholder?: string;
}

export interface CreateVideoAdapterParams extends CreateAdapterParams<VideoSettings> {}

export interface CreateVideoAdapterResult extends VideoAdapter {}
