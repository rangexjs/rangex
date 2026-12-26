export type {
  EditorSettings,
  FocusParams,
  FocusPosition,
  OnContentChangeCallbackFn,
  OnDestroyCallbackFn,
  PlaceholderComponentName,
  PlaceholderContext,
  PlaceholderLine,
  PlaceholderOwner,
  ResolvePlaceholderFn,
  ScopedEditablePlaceholder,
  ScopedEditablePlaceholderCondition,
  ScopedEditablePlaceholderOptions,
  InitialEditorSettings,
} from "@rangex/editor";
export type {
  ToolbarButtonGroup,
  ToolbarButtonRow,
  ToolbarButtonsLayout,
  ToolbarButtonValue,
} from "#constants";
export type { Extension } from "#extensions";
export type {
  CreateRichTextEditorParams,
  CreateRichTextEditorResult,
  OnLangUpdateCallbackFn,
  OnLockedUpdateCallbackFn,
  OnSpellcheckUpdateCallbackFn,
  OnThemeUpdateCallbackFn,
  RichTextEditor,
} from "../CreateRichTextEditor";
export { createRichTextEditor } from "../CreateRichTextEditor";
export { defaultToolbarButtonsLayout } from "#constants";
export type { ThemeValue } from "#context";
