import type { InlineComponent } from "@rangex/core";

import type {
  GetLinkPartsResult,
  LinkAttrs,
  LinkAttrsPatch,
  LinkParamsMismatches,
} from "#components/Link";
import type { BindDerivedStateParams, ReadableState } from "#utilities";

import type {
  CreateAdapterParams,
  HandleElementContext,
  InlineMenuRegistryAnchorStyleFn,
  InlineMenuRegistryOptions,
  MountElementFn,
  SelectionMenuConfigPort,
  SelectionMenuPublicPort,
} from "../_Utilities";
import type { LinkConfigHandle, LinkPublicHandle } from "./CreateLinkHandle";

interface InsertDisplayText {
  type: "insert";
}

interface SingleWrapDisplayText {
  type: "single-wrap";
  value: string;
}

interface MultipleWrapDisplayText {
  type: "multiple-wrap";
}

export type LinkDisplayText =
  | InsertDisplayText
  | SingleWrapDisplayText
  | MultipleWrapDisplayText
  | null;

export interface LinkPlacementOption {
  displayText: string;
  attrs: LinkAttrs;
}

export interface InsertParams extends LinkPlacementOption {}

export interface ValidateParams extends LinkPlacementOption {}

export interface ValidatePartialParams {
  displayText?: string;
  attrs?: LinkAttrsPatch;
}

export type ValidateResult = LinkParamsMismatches | null;

export type OnInsertCallbackFn = (params: InsertParams) => void;
export type DisplayTextProviderFn = () => LinkDisplayText;
export type ValidateProviderFn = (params: ValidateParams) => ValidateResult;
export type ValidatePartialProviderFn = (params: ValidatePartialParams) => ValidateResult;

export type InlineMenuElementContext = HandleElementContext<LinkPublicHandle>;

export type InlineMenuAnchorName = keyof GetLinkPartsResult;

export type InlineMenuAnchorStyleFn = InlineMenuRegistryAnchorStyleFn<InlineMenuAnchorName>;

export type MountInlineMenuElementFn = MountElementFn<InlineMenuElementContext>;

export type InlineMenuElementOptions = InlineMenuRegistryOptions<InlineMenuAnchorName>;

export interface LinkConfigPortProps {
  readonly selectionMenu: SelectionMenuConfigPort;

  bindCanInsert(params: BindDerivedStateParams<boolean>): () => void;
  bindSelectionActive(params: BindDerivedStateParams<boolean>): () => void;

  onInsert(callback: OnInsertCallbackFn): () => void;

  registerDisplayText(provider: DisplayTextProviderFn): void;
  registerValidate(provider: ValidateProviderFn): void;
  registerValidatePartial(provider: ValidatePartialProviderFn): void;

  createHandle(component: InlineComponent): LinkConfigHandle;
}

export interface LinkConfigPort extends LinkConfigPortProps {}

export interface LinkPublicPortProps {
  readonly canInsert: ReadableState<boolean>;
  readonly selectionActive: ReadableState<boolean>;
  readonly selectionMenu: SelectionMenuPublicPort;

  insert(params: InsertParams): void;

  validate(params: ValidateParams): ValidateResult;
  validatePartial(params: ValidatePartialParams): ValidateResult;

  getDisplayText(): LinkDisplayText;

  registerInlineMenuElement(
    mount: MountInlineMenuElementFn,
    options?: InlineMenuElementOptions,
  ): void;
}

export interface LinkPublicPort extends LinkPublicPortProps {}

export interface LinkAdapter {
  configPort: LinkConfigPort;
  publicPort: LinkPublicPort;
}

export interface LinkSettings {}

export interface CreateLinkAdapterParams extends CreateAdapterParams<LinkSettings> {}

export interface CreateLinkAdapterResult extends LinkAdapter {}
