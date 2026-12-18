import type { EditorAPI } from "@rangex/core";

import type { ListConfigPort } from "#adapters/List";

export interface WatchListHandlesParams {
  configPort: ListConfigPort;
  editorAPI: EditorAPI;
}

export type WatchListHandlesResult = () => void;
