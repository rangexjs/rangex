import type { BlockComponent } from "@rangex/core";

import type { EmbedAttrsShape } from "#components/Embed";
import type { GetEmbedPartsResult } from "#components/Embed";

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
import type { EmbedConfigHandle, EmbedPublicHandle } from "./CreateEmbedHandle";

export type QuickActionsElementContext = HandleElementContext<EmbedPublicHandle>;

export type QuickActionsAnchorName = keyof GetEmbedPartsResult;

export type QuickActionsAnchorStyleFn = QuickActionsRegistryAnchorStyleFn<QuickActionsAnchorName>;

export type MountQuickActionsElementFn = MountElementFn<QuickActionsElementContext>;

export type QuickActionsElementOptions = QuickActionsRegistryOptions<QuickActionsAnchorName>;

export type BlockResizeAnchorName = keyof GetEmbedPartsResult;

export type BlockResizeAnchorStyleFn = BlockResizePortAnchorStyleFn<BlockResizeAnchorName>;

export type BlockResizeOptions = BlockResizePortOptions<BlockResizeAnchorName>;

export interface EmbedConfigPortProps {
  readonly blockResize: BlockResizeConfigPort<BlockResizeAnchorName>;
  readonly captionPlaceholder: string;

  createHandle(component: BlockComponent): EmbedConfigHandle;
}

export interface EmbedConfigPort
  extends EmbedConfigPortProps, ValidateDOMAttrsConfigPort<EmbedAttrsShape> {}

export interface EmbedPublicPortProps {
  readonly blockResize: BlockResizePublicPort<BlockResizeAnchorName>;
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
