import type { InlineComponent } from "@rangex/core";

import type { LinkAttrs, LinkAttrsShape } from "#components/Link";
import type { BindDerivedStateParams, ReadableState } from "#utilities";

import type {
  CreateAdapterParams,
  HandleElementContext,
  RegisterElementCallbackFn,
  SelectionMenuConfigPort,
  SelectionMenuPublicPort,
  ValidateDOMAttrsConfigPort,
  ValidateDOMAttrsPublicPort,
} from "../_Utilities";
import type { LinkConfigHandle, LinkPublicHandle } from "./CreateLinkHandle";

export type LinkMenuOpenTrigger = "click" | "selection-in" | "after-insertion";

export interface LinkMenuSettings {
  openAt: LinkMenuOpenTrigger[];
}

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

export interface InsertParams {
  displayText: string;
  attrs: LinkAttrs;
}

export type OnInsertCallbackFn = (params: InsertParams) => void;
export type DisplayTextProviderFn = () => LinkDisplayText;

export type LinkMenuElementContext = HandleElementContext<LinkPublicHandle>;

export type RegisterLinkMenuElementCallbackFn = RegisterElementCallbackFn<LinkMenuElementContext>;

export interface LinkConfigPortProps {
  readonly linkMenuSettings: LinkMenuSettings;
  readonly selectionMenu: SelectionMenuConfigPort;

  bindCanInsert(params: BindDerivedStateParams<boolean>): () => void;
  bindSelectionActive(params: BindDerivedStateParams<boolean>): () => void;

  onInsert(callback: OnInsertCallbackFn): () => void;

  registerDisplayText(provider: DisplayTextProviderFn): void;

  createHandle(component: InlineComponent): LinkConfigHandle;
}

export interface LinkConfigPort
  extends LinkConfigPortProps, ValidateDOMAttrsConfigPort<LinkAttrsShape> {}

export interface LinkPublicPortProps {
  readonly canInsert: ReadableState<boolean>;
  readonly selectionActive: ReadableState<boolean>;
  readonly selectionMenu: SelectionMenuPublicPort;

  insert(params: InsertParams): void;

  getDisplayText(): LinkDisplayText;

  registerLinkMenuElement(callback: RegisterLinkMenuElementCallbackFn): void;
}

export interface LinkPublicPort
  extends LinkPublicPortProps, ValidateDOMAttrsPublicPort<LinkAttrsShape> {}

export interface LinkAdapter {
  configPort: LinkConfigPort;
  publicPort: LinkPublicPort;
}

export interface LinkSettings {
  linkMenu?: LinkMenuSettings;
}

export interface CreateLinkAdapterParams extends CreateAdapterParams<LinkSettings> {}

export interface CreateLinkAdapterResult extends LinkAdapter {}
