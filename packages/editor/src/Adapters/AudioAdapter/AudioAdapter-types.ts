import type { BlockComponent } from "@rangex/core";

import type {
  AudioAttrs,
  AudioAttrsPatch,
  AudioParamsMismatches,
  GetAudioPartsResult,
} from "#components/Audio";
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
import type { AudioConfigHandle, AudioPublicHandle } from "./CreateAudioHandle";

export interface AudioPlacementOption {
  attrs: AudioAttrs;
  fileId: FileId;
}

export interface ValidateParams extends AudioPlacementOption {}

export interface ValidatePartialParams {
  attrs?: AudioAttrsPatch;
  fileId?: FileId;
}

export type ValidateResult = AudioParamsMismatches | null;

export type ValidateProviderFn = (params: ValidateParams) => ValidateResult;
export type ValidatePartialProviderFn = (params: ValidatePartialParams) => ValidateResult;

export type QuickActionsElementContext = HandleElementContext<AudioPublicHandle>;

export type QuickActionsAnchorName = keyof GetAudioPartsResult;

export type QuickActionsAnchorStyleFn = QuickActionsRegistryAnchorStyleFn<QuickActionsAnchorName>;

export type MountQuickActionsElementFn = MountElementFn<QuickActionsElementContext>;

export type QuickActionsElementOptions = QuickActionsRegistryOptions<QuickActionsAnchorName>;

export type BlockResizeAnchorName = keyof GetAudioPartsResult;

export type BlockResizeAnchorStyleFn = BlockResizePortAnchorStyleFn<BlockResizeAnchorName>;

export type BlockResizeOptions = BlockResizePortOptions<BlockResizeAnchorName>;

export interface AudioConfigPortProps {
  readonly blockResize: BlockResizeConfigPort<BlockResizeAnchorName>;
  readonly captionPlaceholder: string;

  registerValidate(provider: ValidateProviderFn): void;
  registerValidatePartial(provider: ValidatePartialProviderFn): void;

  createHandle(component: BlockComponent): AudioConfigHandle;
}

export interface AudioConfigPort extends AudioConfigPortProps {}

export interface AudioPublicPortProps {
  readonly blockResize: BlockResizePublicPort<BlockResizeAnchorName>;
  readonly canSwap: boolean;

  validate(params: ValidateParams): ValidateResult;
  validatePartial(params: ValidatePartialParams): ValidateResult;

  registerQuickActionsElement(
    mount: MountQuickActionsElementFn,
    options?: QuickActionsElementOptions,
  ): void;
}

export interface AudioPublicPort extends AudioPublicPortProps {}

export interface AudioAdapter {
  configPort: AudioConfigPort;
  publicPort: AudioPublicPort;
}

export interface AudioSettings {
  captionPlaceholder?: string;
}

export interface CreateAudioAdapterParams extends CreateAdapterParams<AudioSettings> {}

export interface CreateAudioAdapterResult extends AudioAdapter {}
