import type { BlockComponent } from "@rangex/core";

import type {
  EmbedAttrs,
  EmbedAttrsPatch,
  EmbedParamsMismatches,
  GetEmbedPartsResult,
} from "#components/Embed";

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
import type { EmbedConfigHandle, EmbedPublicHandle } from "./CreateEmbedHandle";

export interface EmbedPlacementOption {
  attrs: EmbedAttrs;
}

export interface ValidateParams extends EmbedPlacementOption {}

export interface ValidatePartialParams {
  attrs?: EmbedAttrsPatch;
}

export type ValidateResult = EmbedParamsMismatches | null;

export type ValidateProviderFn = (params: ValidateParams) => ValidateResult;
export type ValidatePartialProviderFn = (params: ValidatePartialParams) => ValidateResult;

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

  registerValidate(provider: ValidateProviderFn): void;
  registerValidatePartial(provider: ValidatePartialProviderFn): void;

  createHandle(component: BlockComponent): EmbedConfigHandle;
}

export interface EmbedConfigPort extends EmbedConfigPortProps {}

export interface EmbedPublicPortProps {
  readonly blockResize: BlockResizePublicPort<BlockResizeAnchorName>;
  readonly canSwap: boolean;

  validate(params: ValidateParams): ValidateResult;
  validatePartial(params: ValidatePartialParams): ValidateResult;

  registerQuickActionsElement(
    mount: MountQuickActionsElementFn,
    options?: QuickActionsElementOptions,
  ): void;
}

export interface EmbedPublicPort extends EmbedPublicPortProps {}

export interface EmbedAdapter {
  configPort: EmbedConfigPort;
  publicPort: EmbedPublicPort;
}

export interface EmbedSettings {
  captionPlaceholder?: string;
}

export interface CreateEmbedAdapterParams extends CreateAdapterParams<EmbedSettings> {}

export interface CreateEmbedAdapterResult extends EmbedAdapter {}
