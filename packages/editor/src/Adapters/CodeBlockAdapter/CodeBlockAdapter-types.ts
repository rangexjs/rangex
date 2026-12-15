import type { BlockComponent } from "@rangex/core";

import type { CodeBlockAttrValidators } from "#components/CodeBlock";
import type { BindDerivedStateParams } from "#utilities";

import type {
  CreateAdapterParams,
  RegisterFloatingElementCallbackFn,
  RemoveConfigPort,
  RemovePublicPort,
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

export type OnCanInsertUpdateCallbackFn = (canInsert: boolean) => void;
export type OnCanWrapUpdateCallbackFn = (canWrap: boolean) => void;
export type OnIsSelectionActiveUpdateCallbackFn = (isSelectionActive: boolean) => void;
export type OnLanguageUpdateCallbackFn = (value: string | null) => void;
export type OnThemeUpdateCallbackFn = (value: CodeBlockTheme | null) => void;

export interface CodeBlockPlacementOption {
  language: string | null;
  theme: CodeBlockTheme | null;
}

export interface OnInsertCallbackParams extends CodeBlockPlacementOption {}

export type OnInsertCallbackFn = (params: OnInsertCallbackParams) => void;

export interface OnWrapCallbackParams extends CodeBlockPlacementOption {}

export type OnWrapCallbackFn = (params: OnWrapCallbackParams) => void;

export type OnChangeLanguageCallbackFn = (language: string | null) => void;
export type OnChangeThemeCallbackFn = (theme: CodeBlockTheme | null) => void;

export type PlainTextProviderFn = () => string[];

export interface CodeBlockFieldMismatch {
  reason: string;
}

export type ValidateLanguageResult = CodeBlockFieldMismatch | null;
export type ValidateThemeResult = CodeBlockFieldMismatch | null;

export type ValidateLanguageProviderFn = (language: string | null) => ValidateLanguageResult;
export type ValidateThemeProviderFn = (theme: CodeBlockTheme | null) => ValidateThemeResult;

export type RegisterQuickActionsElementCallbackFn =
  RegisterFloatingElementCallbackFn<CodeBlockPublicHandle>;

export interface CodeBlockConfigPortProps {
  readonly getHighlightInfo: GetHighlightInfoFn | null;
  readonly attrValidators: CodeBlockAttrValidators;

  bindCanInsert(params: BindDerivedStateParams<boolean>): () => void;
  bindCanWrap(params: BindDerivedStateParams<boolean>): () => void;
  bindIsSelectionActive(params: BindDerivedStateParams<boolean>): () => void;

  onInsert(callback: OnInsertCallbackFn): () => void;
  onWrap(callback: OnWrapCallbackFn): () => void;
  registerValidateLanguage(provider: ValidateLanguageProviderFn): void;
  registerValidateTheme(provider: ValidateThemeProviderFn): void;

  createHandle(component: BlockComponent): CodeBlockConfigHandle;
}

export interface CodeBlockConfigPort
  extends CodeBlockConfigPortProps, RemoveConfigPort, UnwrapConfigPort {}

export interface InsertParams extends CodeBlockPlacementOption {}

export interface WrapParams extends CodeBlockPlacementOption {}

export interface CodeBlockPublicPortProps {
  readonly canHighlight: boolean;
  readonly canInsert: boolean;
  readonly canWrap: boolean;
  readonly isSelectionActive: boolean;

  onCanInsertUpdate(callback: OnCanInsertUpdateCallbackFn): () => void;
  onCanWrapUpdate(callback: OnCanWrapUpdateCallbackFn): () => void;
  onIsSelectionActiveUpdate(callback: OnIsSelectionActiveUpdateCallbackFn): () => void;

  insert(params: InsertParams): void;
  wrap(params: WrapParams): void;
  validateLanguage(language: string | null): ValidateLanguageResult;
  validateTheme(theme: CodeBlockTheme | null): ValidateThemeResult;

  registerQuickActionsElement(callback: RegisterQuickActionsElementCallbackFn): void;
}

export interface CodeBlockPublicPort
  extends CodeBlockPublicPortProps, RemovePublicPort, UnwrapPublicPort {}

export interface CodeBlockInternals {
  getHighlightInfo: GetHighlightInfoFn | null;
  validateLanguageProvider: ValidateLanguageProviderFn | null;
  validateThemeProvider: ValidateThemeProviderFn | null;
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
