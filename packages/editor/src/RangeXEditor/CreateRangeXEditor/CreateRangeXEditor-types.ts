import type { EditorAPI } from "@rangex/core";

import type { SnapshotSchema } from "#snapshot";

import type { UpdateSettingsParams } from "../Namespaces";

export interface CreateRangeXEditorParams {
  editorAPI: EditorAPI;
  floatingContainer: HTMLDivElement;
  snapshotSchema: SnapshotSchema;
  settings: UpdateSettingsParams;
  cleanupList: Set<() => void>;
}

export interface RangeXEditorInternals {
  isDestroyed: boolean;
}
