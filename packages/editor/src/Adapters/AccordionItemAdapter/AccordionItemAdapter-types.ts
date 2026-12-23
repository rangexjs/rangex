import type { BlockComponent } from "@rangex/core";

import type {
  AccordionItemAttrs,
  AccordionItemAttrsPatch,
  AccordionItemParamsMismatches,
  GetAccordionItemPartsResult,
} from "#components/AccordionItem";
import type { BindDerivedStateParams, ReadableState } from "#utilities";

import type {
  CreateAdapterParams,
  HandleElementContext,
  MountElementFn,
  QuickActionsRegistryAnchorStyleFn,
  QuickActionsRegistryOptions,
  UnwrapConfigPort,
  UnwrapPublicPort,
} from "../_Utilities";
import type {
  AccordionItemConfigHandle,
  AccordionItemPublicHandle,
} from "./CreateAccordionItemHandle";

export interface AccordionItemPlacementOption {
  attrs: AccordionItemAttrs;
}

export interface InsertParams extends AccordionItemPlacementOption {}

export interface WrapParams extends AccordionItemPlacementOption {}

export interface ValidateParams extends AccordionItemPlacementOption {}

export interface ValidatePartialParams {
  attrs?: AccordionItemAttrsPatch;
}

export type ValidateResult = AccordionItemParamsMismatches | null;

export type OnInsertCallbackFn = (params: InsertParams) => void;
export type OnWrapCallbackFn = (params: WrapParams) => void;
export type ValidateProviderFn = (params: ValidateParams) => ValidateResult;
export type ValidatePartialProviderFn = (params: ValidatePartialParams) => ValidateResult;

export type QuickActionsElementContext = HandleElementContext<AccordionItemPublicHandle>;

export type QuickActionsAnchorName = keyof GetAccordionItemPartsResult;

export type QuickActionsAnchorStyleFn = QuickActionsRegistryAnchorStyleFn<QuickActionsAnchorName>;

export type MountQuickActionsElementFn = MountElementFn<QuickActionsElementContext>;

export type QuickActionsElementOptions = QuickActionsRegistryOptions<QuickActionsAnchorName>;

export interface AccordionItemConfigPortProps {
  bindCanInsert(params: BindDerivedStateParams<boolean>): () => void;
  bindCanWrap(params: BindDerivedStateParams<boolean>): () => void;
  bindSelectionActive(params: BindDerivedStateParams<boolean>): () => void;

  onInsert(callback: OnInsertCallbackFn): () => void;
  onWrap(callback: OnWrapCallbackFn): () => void;

  registerValidate(provider: ValidateProviderFn): void;
  registerValidatePartial(provider: ValidatePartialProviderFn): void;

  createHandle(component: BlockComponent): AccordionItemConfigHandle;
}

export interface AccordionItemConfigPort extends AccordionItemConfigPortProps, UnwrapConfigPort {}

export interface AccordionItemPublicPortProps {
  readonly canInsert: ReadableState<boolean>;
  readonly canWrap: ReadableState<boolean>;
  readonly selectionActive: ReadableState<boolean>;

  insert(params: InsertParams): void;
  wrap(params: WrapParams): void;

  validate(params: ValidateParams): ValidateResult;
  validatePartial(params: ValidatePartialParams): ValidateResult;

  registerQuickActionsElement(
    mount: MountQuickActionsElementFn,
    options?: QuickActionsElementOptions,
  ): void;
}

export interface AccordionItemPublicPort extends AccordionItemPublicPortProps, UnwrapPublicPort {}

export interface AccordionItemAdapter {
  configPort: AccordionItemConfigPort;
  publicPort: AccordionItemPublicPort;
}

export interface AccordionItemSettings {}

export interface CreateAccordionItemAdapterParams extends CreateAdapterParams<AccordionItemSettings> {}

export interface CreateAccordionItemAdapterResult extends AccordionItemAdapter {}
