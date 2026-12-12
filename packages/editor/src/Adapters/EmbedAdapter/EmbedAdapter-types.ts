import type { BlockComponent } from "@rangex/core";

import type { EmbedAttrsShape, EmbedAttrValidators } from "#components/Embed";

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

export interface EmbedConfigPortProps {
  readonly blockResize: BlockResize;
  readonly captionPlaceholder: string;
  readonly attrValidators: EmbedAttrValidators;
  readonly quickActions: QuickActionsConfigPort;

  onSourceResolve(callback: OnSourceResolveCallbackFn): () => void;
}

export interface EmbedConfigPort
  extends
    EmbedConfigPortProps,
    CaptionConfigPort,
    BlockAlignConfigPort,
    CurrentComponentConfigPort<BlockComponent>,
    DOMAttrsConfigPort<EmbedAttrsShape>,
    SwapToSourcePlaceholderConfigPort {}

export interface EmbedPublicPortProps {
  readonly quickActions: QuickActionsPublicPort;
}

export interface EmbedPublicPort
  extends
    EmbedPublicPortProps,
    CaptionPublicPort,
    BlockAlignPublicPort,
    CurrentComponentPublicPort,
    DOMAttrsPublicPort<EmbedAttrsShape>,
    SwapToSourcePlaceholderPublicPort {}

export interface EmbedAdapter {
  configPort: EmbedConfigPort;
  publicPort: EmbedPublicPort;
}

export interface EmbedSettings {
  captionPlaceholder?: string;
}

export interface CreateEmbedAdapterParams extends CreateAdapterParams<EmbedSettings> {}

export interface CreateEmbedAdapterResult extends EmbedAdapter {}
