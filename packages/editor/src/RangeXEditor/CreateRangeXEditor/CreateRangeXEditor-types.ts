import type { EditorAPI } from "@rangex/core";

import type { SnapshotSchema } from "#snapshot";

import type { InitialEditorSettings } from "../Namespaces";

export interface CreateRangeXEditorParams {
  editorAPI: EditorAPI;
  snapshotSchema: SnapshotSchema;
  settings: InitialEditorSettings;
  cleanupList: Set<() => void>;
}

export interface RangeXEditorInternals {
  isDestroyed: boolean;
}
