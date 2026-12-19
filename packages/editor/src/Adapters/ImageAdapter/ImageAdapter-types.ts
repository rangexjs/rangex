import type { BlockComponent } from "@rangex/core";

import type { ImageAttrsShape } from "#components/Image";
import type { GetImagePartsResult } from "#components/Image";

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
import type { ImageConfigHandle, ImagePublicHandle } from "./CreateImageHandle";

export type QuickActionsElementContext = HandleElementContext<ImagePublicHandle>;

export type QuickActionsAnchorName = keyof GetImagePartsResult;

export type QuickActionsAnchorStyleFn = QuickActionsRegistryAnchorStyleFn<QuickActionsAnchorName>;

export type MountQuickActionsElementFn = MountElementFn<QuickActionsElementContext>;

export type QuickActionsElementOptions = QuickActionsRegistryOptions<QuickActionsAnchorName>;

export type BlockResizeAnchorName = keyof GetImagePartsResult;

export type BlockResizeAnchorStyleFn = BlockResizePortAnchorStyleFn<BlockResizeAnchorName>;

export type BlockResizeOptions = BlockResizePortOptions<BlockResizeAnchorName>;

export interface ImageConfigPortProps {
  readonly blockResize: BlockResizeConfigPort<BlockResizeAnchorName>;
  readonly captionPlaceholder: string;

  createHandle(component: BlockComponent): ImageConfigHandle;
}

export interface ImageConfigPort
  extends ImageConfigPortProps, ValidateDOMAttrsConfigPort<ImageAttrsShape> {}

export interface ImagePublicPortProps {
  readonly blockResize: BlockResizePublicPort<BlockResizeAnchorName>;
  readonly canSwap: boolean;

  registerQuickActionsElement(
    mount: MountQuickActionsElementFn,
    options?: QuickActionsElementOptions,
  ): void;
}

export interface ImagePublicPort
  extends ImagePublicPortProps, ValidateDOMAttrsPublicPort<ImageAttrsShape> {}

export interface ImageAdapter {
  configPort: ImageConfigPort;
  publicPort: ImagePublicPort;
}

export interface ImageSettings {
  captionPlaceholder?: string;
}

export interface CreateImageAdapterParams extends CreateAdapterParams<ImageSettings> {}

export interface CreateImageAdapterResult extends ImageAdapter {}
