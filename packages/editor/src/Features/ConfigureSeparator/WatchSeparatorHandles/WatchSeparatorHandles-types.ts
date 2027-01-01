import type { EditorAPI } from "@rangex/core";

import type { SeparatorConfigPort } from "#adapters/Separator";
import type { EditorStore } from "#editor-store";

export interface WatchSeparatorHandlesParams {
  configPort: SeparatorConfigPort;
  editorAPI: EditorAPI;
  editorStore: EditorStore;
}

export type WatchSeparatorHandlesResult = () => void;
