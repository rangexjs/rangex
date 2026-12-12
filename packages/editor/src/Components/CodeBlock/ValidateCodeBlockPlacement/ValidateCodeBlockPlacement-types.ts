import type { CodeBlockTheme } from "../CodeBlockStorage";

export interface CodeBlockFieldMismatch {
  reason: string;
}

export interface ValidateCodeBlockLanguageParams {
  language: string | null;
}

export type ValidateCodeBlockLanguageResult = CodeBlockFieldMismatch | null;

export interface ValidateCodeBlockThemeParams {
  theme: CodeBlockTheme | null;
}

export type ValidateCodeBlockThemeResult = CodeBlockFieldMismatch | null;

export interface ValidateCodeBlockPlacementParams {
  language: string | null;
  theme: CodeBlockTheme | null;
}

export interface CodeBlockPlacementMismatch {
  field: "language" | "theme";
  reason: string;
}

export type ValidateCodeBlockPlacementResult = CodeBlockPlacementMismatch | null;
