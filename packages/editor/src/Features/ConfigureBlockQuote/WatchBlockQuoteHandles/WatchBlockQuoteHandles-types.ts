import type { EditorAPI } from "@rangex/core";

import type { BlockQuoteConfigPort } from "#adapters/BlockQuote";
import type { EditorStore } from "#editor-store";

export interface WatchBlockQuoteHandlesParams {
  configPort: BlockQuoteConfigPort;
  editorAPI: EditorAPI;
  editorStore: EditorStore;
}

export type WatchBlockQuoteHandlesResult = () => void;
