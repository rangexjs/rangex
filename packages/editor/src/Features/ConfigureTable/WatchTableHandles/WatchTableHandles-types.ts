import type { EditorAPI } from "@rangex/core";

import type { TableConfigPort } from "#adapters/Table";
import type { EditorStore } from "#editor-store";

import type { TableContextMenuAppearance } from "../HandleTableContextMenuAppearance";

export interface WatchTableHandlesParams {
  configPort: TableConfigPort;
  editorAPI: EditorAPI;
  editorStore: EditorStore;
}

export type WatchTableHandlesResult = () => void;

export interface TrackedTable {
  contextMenuAppearance: TableContextMenuAppearance;
  cleanup: () => void;
}
