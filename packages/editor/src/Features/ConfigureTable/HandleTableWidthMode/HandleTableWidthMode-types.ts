import type { EditorAPI } from "@rangex/core";

import type { TableConfigPort } from "#adapters/Table";

export interface HandleTableWidthModeParams {
  configPort: TableConfigPort;
  editorAPI: EditorAPI;
}
