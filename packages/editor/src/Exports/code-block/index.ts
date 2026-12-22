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
  QuickActionsElementContext,
  QuickActionsAnchorName,
  QuickActionsAnchorStyleFn,
  MountQuickActionsElementFn,
  QuickActionsElementOptions,
  ThemedCodeLine,
  ThemedCodeLines,
  ValidateParams,
  ValidatePartialParams,
  ValidateResult,
  WrapParams,
} from "#adapters/CodeBlock";
export type {
  CodeBlockAttrs,
  CodeBlockAttrsShape,
  CodeBlockAttrValidators,
  CodeBlockParamMismatch,
  CodeBlockParamsMismatches,
  CreateCodeBlockAttrValidatorsParams,
} from "#components/CodeBlock";
export { CodeBlock } from "#rangex-editor";
export type { CreateCodeBlockSchemaParams, CodeBlockSchema } from "#components/CodeBlock";
export { createCodeBlockSchema } from "#components/CodeBlock";
