import type { BlockComponent } from "@rangex/core";

import type { AudioAttrsShape } from "#components/Audio";
import type { GetAudioPartsResult } from "#components/Audio";
import type { GetAnchorStyleFn } from "#engine-links";

import type {
  BlockResize,
  CreateAdapterParams,
  HandleElementContext,
  MountElementFn,
  QuickActionsRegistryOptions,
  ValidateDOMAttrsConfigPort,
  ValidateDOMAttrsPublicPort,
} from "../_Utilities";
import type { AudioConfigHandle, AudioPublicHandle } from "./CreateAudioHandle";

export type QuickActionsElementContext = HandleElementContext<AudioPublicHandle>;

export type QuickActionsAnchorName = keyof GetAudioPartsResult;

export type QuickActionsAnchorStyleFn = GetAnchorStyleFn<QuickActionsAnchorName>;

export type MountQuickActionsElementFn = MountElementFn<QuickActionsElementContext>;

export type QuickActionsElementOptions = QuickActionsRegistryOptions<QuickActionsAnchorName>;

export interface AudioConfigPortProps {
  readonly blockResize: BlockResize;
  readonly captionPlaceholder: string;

  createHandle(component: BlockComponent): AudioConfigHandle;
}

export interface AudioConfigPort
  extends AudioConfigPortProps, ValidateDOMAttrsConfigPort<AudioAttrsShape> {}

export interface AudioPublicPortProps {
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
