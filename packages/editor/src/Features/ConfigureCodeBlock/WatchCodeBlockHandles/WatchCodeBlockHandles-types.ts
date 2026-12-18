import type { EditorAPI } from "@rangex/core";

import type { CodeBlockConfigPort } from "#adapters/CodeBlock";
import type { EditorStore } from "#editor-store";

import type { CodeHighlighter } from "../CodeHighlighter";

export interface WatchCodeBlockHandlesParams {
  configPort: CodeBlockConfigPort;
  editorAPI: EditorAPI;
  editorStore: EditorStore;
  codeHighlighter: CodeHighlighter;
}

export type WatchCodeBlockHandlesResult = () => void;
