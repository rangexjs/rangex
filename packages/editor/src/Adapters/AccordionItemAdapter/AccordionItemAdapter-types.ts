import type { BlockComponent } from "@rangex/core";

import type { AccordionItemAttrs, AccordionItemAttrsShape } from "#components/AccordionItem";
import type { GetAccordionItemPartsResult } from "#components/AccordionItem";
import type { GetAnchorStyleFn } from "#engine-links";
import type { BindDerivedStateParams, ReadableState } from "#utilities";

import type {
  CreateAdapterParams,
  HandleElementContext,
  MountElementFn,
  QuickActionsRegistryOptions,
  UnwrapConfigPort,
  UnwrapPublicPort,
  ValidateDOMAttrsConfigPort,
  ValidateDOMAttrsPublicPort,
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

export type OnInsertCallbackFn = (params: InsertParams) => void;
export type OnWrapCallbackFn = (params: WrapParams) => void;

export type QuickActionsElementContext = HandleElementContext<AccordionItemPublicHandle>;

export type QuickActionsAnchorName = keyof GetAccordionItemPartsResult;

export type QuickActionsAnchorStyleFn = GetAnchorStyleFn<QuickActionsAnchorName>;

export type MountQuickActionsElementFn = MountElementFn<QuickActionsElementContext>;

export type QuickActionsElementOptions = QuickActionsRegistryOptions<QuickActionsAnchorName>;

export interface AccordionItemConfigPortProps {
  bindCanInsert(params: BindDerivedStateParams<boolean>): () => void;
  bindCanWrap(params: BindDerivedStateParams<boolean>): () => void;
  bindSelectionActive(params: BindDerivedStateParams<boolean>): () => void;

  onInsert(callback: OnInsertCallbackFn): () => void;
  onWrap(callback: OnWrapCallbackFn): () => void;

  createHandle(component: BlockComponent): AccordionItemConfigHandle;
}

export interface AccordionItemConfigPort
  extends
    AccordionItemConfigPortProps,
    UnwrapConfigPort,
    ValidateDOMAttrsConfigPort<AccordionItemAttrsShape> {}

export interface AccordionItemPublicPortProps {
  readonly canInsert: ReadableState<boolean>;
  readonly canWrap: ReadableState<boolean>;
  readonly selectionActive: ReadableState<boolean>;

  insert(params: InsertParams): void;
  wrap(params: WrapParams): void;

  registerQuickActionsElement(
    mount: MountQuickActionsElementFn,
    options?: QuickActionsElementOptions,
  ): void;
}

export interface AccordionItemPublicPort
  extends
    AccordionItemPublicPortProps,
    UnwrapPublicPort,
    ValidateDOMAttrsPublicPort<AccordionItemAttrsShape> {}

export interface AccordionItemAdapter {
  configPort: AccordionItemConfigPort;
  publicPort: AccordionItemPublicPort;
}

export interface AccordionItemSettings {}

export interface CreateAccordionItemAdapterParams extends CreateAdapterParams<AccordionItemSettings> {}

export interface CreateAccordionItemAdapterResult extends AccordionItemAdapter {}
