import type { EditorAPI } from "@rangex/core";

import type { CodeBlockConfigPort } from "#adapters/CodeBlock";

import type { CodeHighlighter } from "../CodeHighlighter";

export interface WatchCodeBlockHandlesParams {
  configPort: CodeBlockConfigPort;
  editorAPI: EditorAPI;
  codeHighlighter: CodeHighlighter;
}

export type WatchCodeBlockHandlesResult = () => void;
