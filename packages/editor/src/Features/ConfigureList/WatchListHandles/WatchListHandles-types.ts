import type { EditorAPI } from "@rangex/core";

import type { ListConfigPort } from "#adapters/List";
import type { EditorStore } from "#editor-store";

export interface WatchListHandlesParams {
  configPort: ListConfigPort;
  editorAPI: EditorAPI;
  editorStore: EditorStore;
}

export type WatchListHandlesResult = () => void;
