import type { BlockComponent } from "@rangex/core";

import type { AudioAttrsShape } from "#components/Audio";
import type { GetAudioPartsResult } from "#components/Audio";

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
import type { AudioConfigHandle, AudioPublicHandle } from "./CreateAudioHandle";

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

  createHandle(component: BlockComponent): AudioConfigHandle;
}

export interface AudioConfigPort
  extends AudioConfigPortProps, ValidateDOMAttrsConfigPort<AudioAttrsShape> {}

export interface AudioPublicPortProps {
  readonly blockResize: BlockResizePublicPort<BlockResizeAnchorName>;
  readonly canSwap: boolean;

  registerQuickActionsElement(
    mount: MountQuickActionsElementFn,
    options?: QuickActionsElementOptions,
  ): void;
}

export interface AudioPublicPort
  extends AudioPublicPortProps, ValidateDOMAttrsPublicPort<AudioAttrsShape> {}

export interface AudioAdapter {
  configPort: AudioConfigPort;
  publicPort: AudioPublicPort;
}

export interface AudioSettings {
  captionPlaceholder?: string;
}

export interface CreateAudioAdapterParams extends CreateAdapterParams<AudioSettings> {}

export interface CreateAudioAdapterResult extends AudioAdapter {}
