import type { EditorAPI } from "@rangex/core";

import type { EditorStore } from "#editor-store";

import type { TableHandles } from "../WatchTableHandles";

export interface HandleTableContextMenuTriggersParams {
  editorAPI: EditorAPI;
  editorStore: EditorStore;
  tableHandles: TableHandles;
}
