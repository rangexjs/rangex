import type { BlockComponent } from "@rangex/core";

import type { CodeBlockParamsMismatches, GetCodeBlockPartsResult } from "#components/CodeBlock";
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
import type { CodeBlockConfigHandle, CodeBlockPublicHandle } from "./CreateCodeBlockHandle";

export interface CodeBlockTheme {
  light: string;
  dark: string;
}

export interface GetHighlightInfoParams {
  lines: string[];
  language: string;
  theme: CodeBlockTheme;
}

export interface ThemedChars {
  colors: CodeBlockTheme;
  content: string;
}

export type ThemedCodeLine = ThemedChars[];

export type ThemedCodeLines = ThemedCodeLine[];

export interface HighlightInfo {
  backgrounds: CodeBlockTheme;
  foregrounds: CodeBlockTheme;
  codeLines: ThemedCodeLines;
}

export type GetHighlightInfoFn = (params: GetHighlightInfoParams) => Promise<HighlightInfo | null>;

export type HighlightCodeFn = (params: GetHighlightInfoParams) => HighlightInfo | null;

export interface CodeBlockPlacementOption {
  language: string | null;
  theme: CodeBlockTheme | null;
}

export interface OnInsertCallbackParams extends CodeBlockPlacementOption {}

export type OnInsertCallbackFn = (params: OnInsertCallbackParams) => void;

export interface OnWrapCallbackParams extends CodeBlockPlacementOption {}

export type OnWrapCallbackFn = (params: OnWrapCallbackParams) => void;

export type OnSetLanguageCallbackFn = (language: string | null) => void;
export type OnSetThemeCallbackFn = (theme: CodeBlockTheme | null) => void;

export type PlainTextProviderFn = () => string[];

export interface ValidateParams extends CodeBlockPlacementOption {}

export interface ValidatePartialParams {
  language?: string | null;
  theme?: CodeBlockTheme | null;
}

export type ValidateResult = CodeBlockParamsMismatches | null;

export type ValidateProviderFn = (params: ValidateParams) => ValidateResult;
export type ValidatePartialProviderFn = (params: ValidatePartialParams) => ValidateResult;

export type QuickActionsElementContext = HandleElementContext<CodeBlockPublicHandle>;

export type QuickActionsAnchorName = keyof GetCodeBlockPartsResult;

export type QuickActionsAnchorStyleFn = QuickActionsRegistryAnchorStyleFn<QuickActionsAnchorName>;

export type MountQuickActionsElementFn = MountElementFn<QuickActionsElementContext>;

export type QuickActionsElementOptions = QuickActionsRegistryOptions<QuickActionsAnchorName>;

export interface CodeBlockConfigPortProps {
  readonly getHighlightInfo: GetHighlightInfoFn | null;

  bindCanInsert(params: BindDerivedStateParams<boolean>): () => void;
  bindCanWrap(params: BindDerivedStateParams<boolean>): () => void;
  bindSelectionActive(params: BindDerivedStateParams<boolean>): () => void;

  onInsert(callback: OnInsertCallbackFn): () => void;
  onWrap(callback: OnWrapCallbackFn): () => void;
  registerValidate(provider: ValidateProviderFn): void;
  registerValidatePartial(provider: ValidatePartialProviderFn): void;

  createHandle(component: BlockComponent): CodeBlockConfigHandle;
}

export interface CodeBlockConfigPort extends CodeBlockConfigPortProps, UnwrapConfigPort {}

export interface InsertParams extends CodeBlockPlacementOption {}

export interface WrapParams extends CodeBlockPlacementOption {}

export interface CodeBlockPublicPortProps {
  readonly canHighlight: boolean;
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

export interface CodeBlockPublicPort extends CodeBlockPublicPortProps, UnwrapPublicPort {}

export interface CodeBlockInternals {
  getHighlightInfo: GetHighlightInfoFn | null;
}

export interface CodeBlockAdapter {
  configPort: CodeBlockConfigPort;
  publicPort: CodeBlockPublicPort;
}

export interface CodeBlockSettings {
  getHighlightInfo?: GetHighlightInfoFn;
}

export interface CreateCodeBlockAdapterParams extends CreateAdapterParams<CodeBlockSettings> {}

export interface CreateCodeBlockAdapterResult extends CodeBlockAdapter {}
