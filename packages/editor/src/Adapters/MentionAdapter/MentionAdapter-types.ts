import type { InlineComponent } from "@rangex/core";

import type { GetMentionPartsResult, MentionParamsMismatches } from "#components/Mention";

import type {
  CaretMenuConfigPort,
  CaretMenuPublicPort,
  CreateAdapterParams,
  HandleElementContext,
  MountElementFn,
  QuickActionsRegistryAnchorStyleFn,
  QuickActionsRegistryOptions,
} from "../_Utilities";
import type { MentionConfigHandle, MentionPublicHandle } from "./CreateMentionHandle";

export interface MentionPlacementOption {
  userId: string;
  displayText: string;
}

export interface SelectParams extends MentionPlacementOption {}

export interface ValidateParams extends MentionPlacementOption {}

export interface ValidatePartialParams {
  userId?: string;
  displayText?: string;
}

export type ValidateResult = MentionParamsMismatches | null;

export type OnSelectCallbackFn = (params: SelectParams) => void;
export type ValidateProviderFn = (params: ValidateParams) => ValidateResult;
export type ValidatePartialProviderFn = (params: ValidatePartialParams) => ValidateResult;

export type QuickActionsElementContext = HandleElementContext<MentionPublicHandle>;

export type QuickActionsAnchorName = keyof GetMentionPartsResult;

export type QuickActionsAnchorStyleFn = QuickActionsRegistryAnchorStyleFn<QuickActionsAnchorName>;

export type MountQuickActionsElementFn = MountElementFn<QuickActionsElementContext>;

export type QuickActionsElementOptions = QuickActionsRegistryOptions<QuickActionsAnchorName>;

export interface MentionConfigPortProps {
  readonly caretMenu: CaretMenuConfigPort;

  onSelect(callback: OnSelectCallbackFn): () => void;

  registerValidate(provider: ValidateProviderFn): void;
  registerValidatePartial(provider: ValidatePartialProviderFn): void;

  createHandle(component: InlineComponent): MentionConfigHandle;
}

export interface MentionConfigPort extends MentionConfigPortProps {}

export interface MentionPublicPortProps {
  readonly caretMenu: CaretMenuPublicPort;

  select(params: SelectParams): void;

  validate(params: ValidateParams): ValidateResult;
  validatePartial(params: ValidatePartialParams): ValidateResult;

  registerQuickActionsElement(
    mount: MountQuickActionsElementFn,
    options?: QuickActionsElementOptions,
  ): void;
}

export interface MentionPublicPort extends MentionPublicPortProps {}

export interface MentionAdapter {
  configPort: MentionConfigPort;
  publicPort: MentionPublicPort;
}

export interface MentionSettings {}

export interface CreateMentionAdapterParams extends CreateAdapterParams<MentionSettings> {}

export interface CreateMentionAdapterResult extends MentionAdapter {}
