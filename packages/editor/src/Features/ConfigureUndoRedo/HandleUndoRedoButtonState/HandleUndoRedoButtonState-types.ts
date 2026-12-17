import type { EditorAPI } from "@rangex/core";

import type { UndoRedoConfigPort } from "#adapters/UndoRedo";
import type { EditorStore } from "#editor-store";

export interface HandleUndoRedoButtonStateParams {
  configPort: UndoRedoConfigPort;
  editorAPI: EditorAPI;
  editorStore: EditorStore;
}
