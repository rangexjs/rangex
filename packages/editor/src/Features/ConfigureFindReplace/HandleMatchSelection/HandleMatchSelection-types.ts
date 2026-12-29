import type { EditorAPI } from "@rangex/core";

import type { FindReplaceConfigPort } from "#adapters/FindReplace";

export interface HandleMatchSelectionParams {
  configPort: FindReplaceConfigPort;
  editorAPI: EditorAPI;
}
