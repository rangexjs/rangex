import type { EditorAPI } from "@rangex/core";

import type { SnapshotSchema } from "#snapshot";
import type { Scheduler } from "#utilities";

import type { InitialEditorSettings } from "../Namespaces";

export interface CreateRangeXEditorParams {
  editorAPI: EditorAPI;
  snapshotSchema: SnapshotSchema;
  settings: InitialEditorSettings;
  scheduler: Scheduler;
  cleanupList: Set<() => void>;
}

export interface RangeXEditorInternals {
  isDestroyed: boolean;
}
