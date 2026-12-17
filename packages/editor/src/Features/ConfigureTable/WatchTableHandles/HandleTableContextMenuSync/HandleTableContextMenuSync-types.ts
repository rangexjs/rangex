import type { BlockComponent, EditorAPI } from "@rangex/core";

import type { EditorStore } from "#editor-store";

import type { TrackedTable } from "../WatchTableHandles-types";

export interface SyncTableContextMenusParams {
  editorAPI: EditorAPI;
  trackedTables: ReadonlyMap<BlockComponent, TrackedTable>;
}

export interface HandleTableContextMenuSyncParams {
  editorAPI: EditorAPI;
  editorStore: EditorStore;
  trackedTables: ReadonlyMap<BlockComponent, TrackedTable>;
}

export interface TableContextMenuSync {
  sync(): void;
  cleanup(): void;
}

export type HandleTableContextMenuSyncResult = TableContextMenuSync;
