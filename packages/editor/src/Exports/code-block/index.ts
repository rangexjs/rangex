export type {
  CodeBlockPublicHandle,
  CodeBlockPublicPort,
  CodeBlockSettings,
  CodeBlockTheme,
  GetHighlightInfoFn,
  GetHighlightInfoParams,
  HighlightCodeFn,
  HighlightInfo,
  InsertParams,
  OnCanInsertUpdateCallbackFn,
  OnCanWrapUpdateCallbackFn,
  OnIsQuickActionsOpenUpdateCallbackFn,
  OnIsSelectionActiveUpdateCallbackFn,
  OnLanguageUpdateCallbackFn,
  OnThemeUpdateCallbackFn,
  RegisterQuickActionsElementCallbackFn,
  ThemedCodeLine,
  ThemedCodeLines,
  ValidateLanguageResult,
  ValidateThemeResult,
  WrapParams,
} from "#adapters/CodeBlock";
export type {
  CodeBlockAttrs,
  CodeBlockAttrsShape,
  CodeBlockAttrValidators,
  CreateCodeBlockAttrValidatorsParams,
} from "#components/CodeBlock";
export { CodeBlock } from "#rangex-editor";
export type { CreateCodeBlockSchemaParams, CodeBlockSchema } from "#components/CodeBlock";
export { createCodeBlockSchema } from "#components/CodeBlock";
