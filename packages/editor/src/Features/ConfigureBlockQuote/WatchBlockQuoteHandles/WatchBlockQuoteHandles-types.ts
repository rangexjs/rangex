import type { EditorAPI } from "@rangex/core";

import type { BlockQuoteConfigPort } from "#adapters/BlockQuote";

export interface WatchBlockQuoteHandlesParams {
  configPort: BlockQuoteConfigPort;
  editorAPI: EditorAPI;
}

export type WatchBlockQuoteHandlesResult = () => void;
