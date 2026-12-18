import type { EditorAPI } from "@rangex/core";

import type { SeparatorConfigPort } from "#adapters/Separator";

export interface WatchSeparatorHandlesParams {
  configPort: SeparatorConfigPort;
  editorAPI: EditorAPI;
}

export type WatchSeparatorHandlesResult = () => void;
