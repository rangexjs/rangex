import type { EditorAPI } from "@rangex/core";

import type { CharacterCountConfigPort } from "#adapters/CharacterCount";
import type { EditorStore } from "#editor-store";

export interface HandleCountUpdateParams {
  configPort: CharacterCountConfigPort;
  editorAPI: EditorAPI;
  editorStore: EditorStore;
}
