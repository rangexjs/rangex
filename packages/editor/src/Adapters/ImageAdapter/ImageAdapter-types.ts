import type { BlockComponent } from "@rangex/core";

import type {
  GetImagePartsResult,
  ImageAttrs,
  ImageAttrsPatch,
  ImageParamsMismatches,
} from "#components/Image";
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
import type { ImageConfigHandle, ImagePublicHandle } from "./CreateImageHandle";

export interface ImagePlacementOption {
  attrs: ImageAttrs;
  fileId: FileId;
}

export interface ValidateParams extends ImagePlacementOption {}

export interface ValidatePartialParams {
  attrs?: ImageAttrsPatch;
  fileId?: FileId;
}

export type ValidateResult = ImageParamsMismatches | null;

export type ValidateProviderFn = (params: ValidateParams) => ValidateResult;
export type ValidatePartialProviderFn = (params: ValidatePartialParams) => ValidateResult;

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

  registerValidate(provider: ValidateProviderFn): void;
  registerValidatePartial(provider: ValidatePartialProviderFn): void;

  createHandle(component: BlockComponent): ImageConfigHandle;
}

export interface ImageConfigPort extends ImageConfigPortProps {}

export interface ImagePublicPortProps {
  readonly blockResize: BlockResizePublicPort<BlockResizeAnchorName>;
  readonly canSwap: boolean;

  validate(params: ValidateParams): ValidateResult;
  validatePartial(params: ValidatePartialParams): ValidateResult;

  registerQuickActionsElement(
    mount: MountQuickActionsElementFn,
    options?: QuickActionsElementOptions,
  ): void;
}

export interface ImagePublicPort extends ImagePublicPortProps {}

export interface ImageAdapter {
  configPort: ImageConfigPort;
  publicPort: ImagePublicPort;
}

export interface ImageSettings {
  captionPlaceholder?: string;
}

export interface CreateImageAdapterParams extends CreateAdapterParams<ImageSettings> {}

export interface CreateImageAdapterResult extends ImageAdapter {}
