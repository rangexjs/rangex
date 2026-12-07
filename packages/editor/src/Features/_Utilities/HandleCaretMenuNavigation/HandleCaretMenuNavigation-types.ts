import type { EditorAPI } from "@rangex/core";

import type { CaretMenuConfigPort } from "#adapters";

export interface HandleCaretMenuNavigationParams {
  port: CaretMenuConfigPort;
  editorAPI: EditorAPI;
}
