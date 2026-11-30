import type { EditorAPI } from "@rangex/core";

import type { CharacterCountConfigPort } from "#adapters/CharacterCount";

export interface HandleCountUpdateParams {
  configPort: CharacterCountConfigPort;
  editorAPI: EditorAPI;
}
