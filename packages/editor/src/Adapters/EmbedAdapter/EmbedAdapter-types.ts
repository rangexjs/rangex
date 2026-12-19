import type { BlockComponent } from "@rangex/core";

import type { EmbedAttrsShape } from "#components/Embed";
import type { GetEmbedPartsResult } from "#components/Embed";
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
import type { EmbedConfigHandle, EmbedPublicHandle } from "./CreateEmbedHandle";

export type QuickActionsElementContext = HandleElementContext<EmbedPublicHandle>;

export type QuickActionsAnchorName = keyof GetEmbedPartsResult;

export type QuickActionsAnchorStyleFn = GetAnchorStyleFn<QuickActionsAnchorName>;

export type MountQuickActionsElementFn = MountElementFn<QuickActionsElementContext>;

export type QuickActionsElementOptions = QuickActionsRegistryOptions<QuickActionsAnchorName>;

export interface EmbedConfigPortProps {
  readonly blockResize: BlockResize;
  readonly captionPlaceholder: string;

  createHandle(component: BlockComponent): EmbedConfigHandle;
}

export interface EmbedConfigPort
  extends EmbedConfigPortProps, ValidateDOMAttrsConfigPort<EmbedAttrsShape> {}

export interface EmbedPublicPortProps {
  readonly canSwap: boolean;

  registerQuickActionsElement(
    mount: MountQuickActionsElementFn,
    options?: QuickActionsElementOptions,
  ): void;
}

export interface EmbedPublicPort
  extends EmbedPublicPortProps, ValidateDOMAttrsPublicPort<EmbedAttrsShape> {}

export interface EmbedAdapter {
  configPort: EmbedConfigPort;
  publicPort: EmbedPublicPort;
}

export interface EmbedSettings {
  captionPlaceholder?: string;
}

export interface CreateEmbedAdapterParams extends CreateAdapterParams<EmbedSettings> {}

export interface CreateEmbedAdapterResult extends EmbedAdapter {}
