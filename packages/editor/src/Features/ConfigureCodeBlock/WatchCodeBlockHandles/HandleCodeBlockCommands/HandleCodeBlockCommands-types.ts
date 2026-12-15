import type { EditorAPI } from "@rangex/core";

import type { CodeBlockConfigHandle, CodeBlockTheme } from "#adapters/CodeBlock";

import type { CodeHighlighter } from "../../CodeHighlighter";

export type OnStorageChangeCallbackFn = () => void;

export interface HandleCodeBlockCommandsParams {
  configHandle: CodeBlockConfigHandle;
  editorAPI: EditorAPI;
  codeHighlighter: CodeHighlighter;
  onStorageChange: OnStorageChangeCallbackFn;
}

export interface IsHighlightedParams {
  language: string | null;
  theme: CodeBlockTheme | null;
}

export type HandleCodeBlockCommandsResult = () => void;
