import type { CodeBlockTheme } from "../CodeBlockStorage";

export interface CodeBlockParamMismatch {
  reason: string;
}

export interface CodeBlockParamsMismatches {
  language?: CodeBlockParamMismatch;
  theme?: CodeBlockParamMismatch;
}

export interface CollectMismatchesParams {
  languageMismatch: CodeBlockParamMismatch | null;
  themeMismatch: CodeBlockParamMismatch | null;
}

export type CollectMismatchesResult = CodeBlockParamsMismatches | null;

export interface ValidateCodeBlockLanguageParams {
  language: string | null;
}

export type ValidateCodeBlockLanguageResult = CodeBlockParamMismatch | null;

export interface ValidateCodeBlockThemeParams {
  theme: CodeBlockTheme | null;
}

export type ValidateCodeBlockThemeResult = CodeBlockParamMismatch | null;

export interface ValidateCodeBlockParamsParams {
  language: string | null;
  theme: CodeBlockTheme | null;
}

export type ValidateCodeBlockParamsResult = CodeBlockParamsMismatches | null;

export interface ValidateCodeBlockPartialParamsParams {
  language?: string | null;
  theme?: CodeBlockTheme | null;
}

export type ValidateCodeBlockPartialParamsResult = CodeBlockParamsMismatches | null;
