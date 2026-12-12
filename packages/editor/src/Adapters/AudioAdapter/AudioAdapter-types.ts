import type { BlockComponent } from "@rangex/core";

import type { AudioAttrsShape, AudioAttrValidators } from "#components/Audio";

import type {
  BlockAlignConfigPort,
  BlockAlignPublicPort,
  BlockResize,
  CaptionConfigPort,
  CaptionPublicPort,
  CreateAdapterParams,
  CurrentComponentConfigPort,
  CurrentComponentPublicPort,
  DOMAttrsConfigPort,
  DOMAttrsPublicPort,
  OnSourceResolveCallbackFn,
  QuickActionsConfigPort,
  QuickActionsPublicPort,
  SwapToSourcePlaceholderConfigPort,
  SwapToSourcePlaceholderPublicPort,
} from "../_Utilities";

export interface AudioConfigPortProps {
  readonly blockResize: BlockResize;
  readonly captionPlaceholder: string;
  readonly attrValidators: AudioAttrValidators;
  readonly quickActions: QuickActionsConfigPort;

  onSourceResolve(callback: OnSourceResolveCallbackFn): () => void;
}

export interface AudioConfigPort
  extends
    AudioConfigPortProps,
    CaptionConfigPort,
    BlockAlignConfigPort,
    CurrentComponentConfigPort<BlockComponent>,
    DOMAttrsConfigPort<AudioAttrsShape>,
    SwapToSourcePlaceholderConfigPort {}

export interface AudioPublicPortProps {
  readonly quickActions: QuickActionsPublicPort;
}

export interface AudioPublicPort
  extends
    AudioPublicPortProps,
    CaptionPublicPort,
    BlockAlignPublicPort,
    CurrentComponentPublicPort,
    DOMAttrsPublicPort<AudioAttrsShape>,
    SwapToSourcePlaceholderPublicPort {}

export interface AudioAdapter {
  configPort: AudioConfigPort;
  publicPort: AudioPublicPort;
}

export interface AudioSettings {
  captionPlaceholder?: string;
}

export interface CreateAudioAdapterParams extends CreateAdapterParams<AudioSettings> {}

export interface CreateAudioAdapterResult extends AudioAdapter {}
